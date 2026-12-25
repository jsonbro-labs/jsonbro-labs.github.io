//! One operation: text in, and a JSON report out with the formatted lines and the repairs.
//!
//! The page writes UTF-8 where `room` says, calls `repair`, and reads the report from
//! `report_at`. Positions are in UTF-16 units, as in JavaScript.

use jsonbro_core::{
    CoreError, FormatOptions, JsString, LineTokenKind, ParseOptions, Severity, format, parse,
};
use std::cell::RefCell;
use std::fmt::Write;

/// The page shows no more than this, and handing over all of them can take seconds.
const MOST_REPAIRS: usize = 200;
const MOST_LINES: usize = 500;

thread_local! {
    static INPUT: RefCell<Vec<u8>> = const { RefCell::new(Vec::new()) };
    static REPORT: RefCell<String> = const { RefCell::new(String::new()) };
}

/// Makes room for this many bytes of text and says where.
#[unsafe(no_mangle)]
pub extern "C" fn room(length: usize) -> *mut u8 {
    INPUT.with_borrow_mut(|input| {
        input.clear();
        input.resize(length, 0);
        input.as_mut_ptr()
    })
}

/// Reads the text and writes the report. Returns the report's length.
#[unsafe(no_mangle)]
pub extern "C" fn repair() -> usize {
    let report = INPUT.with_borrow(|input| {
        let text = String::from_utf8_lossy(input);
        report(&text).unwrap_or_else(|error| {
            let message = JsString::from(error.to_string().as_str()).to_json();
            format!(r#"{{"error":{message}}}"#)
        })
    });
    REPORT.with_borrow_mut(|kept| {
        *kept = report;
        kept.len()
    })
}

#[unsafe(no_mangle)]
pub extern "C" fn report_at() -> *const u8 {
    REPORT.with_borrow(|report| report.as_ptr())
}

fn report(text: &str) -> Result<String, CoreError> {
    let document = parse(text, &ParseOptions::default())?;
    let repairs = document.repairs();
    let mut out = format!(r#"{{"repairCount":{},"repairs":["#, repairs.len());
    for (at, repair) in repairs.iter().take(MOST_REPAIRS).enumerate() {
        let comma = if at > 0 { "," } else { "" };
        let _ = write!(
            out,
            r#"{comma}{{"offset":{},"length":{},"line":{},"column":{},"serious":{},"message":{}}}"#,
            repair.offset,
            repair.length,
            repair.position.line,
            repair.position.column,
            repair.severity != Severity::Info,
            repair.message.to_json(),
        );
    }
    let formatted = format(&document, &FormatOptions::default())?;
    let count = formatted.line_count();
    let _ = write!(
        out,
        r#"],"text":{},"lineCount":{count},"lines":["#,
        formatted.text().to_json()
    );
    for line in 0..count.min(MOST_LINES) {
        let units = formatted.line_text(line)?;
        let comma = if line > 0 { "," } else { "" };
        let _ = write!(
            out,
            r#"{comma}{{"text":{},"tokens":["#,
            JsString::from_units(units.to_vec()).to_json()
        );
        for (at, token) in formatted.line_tokens(line)?.enumerate() {
            let comma = if at > 0 { "," } else { "" };
            let kind = match token.kind {
                LineTokenKind::Key => "key",
                LineTokenKind::String => "string",
                LineTokenKind::Number => "number",
                LineTokenKind::Boolean | LineTokenKind::Null => "word",
                _ => "mark",
            };
            let _ = write!(
                out,
                r#"{comma}["{kind}",{},{}]"#,
                token.range.start, token.range.end
            );
        }
        out.push_str("]}");
    }
    out.push_str("]}");
    Ok(out)
}
