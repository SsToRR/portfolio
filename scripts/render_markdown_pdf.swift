import CoreGraphics
import CoreText
import Foundation

struct Block {
    let text: String
    let style: String
}

func color(_ red: CGFloat, _ green: CGFloat, _ blue: CGFloat) -> CGColor {
    CGColor(colorSpace: CGColorSpaceCreateDeviceRGB(), components: [red, green, blue, 1])!
}

func plainMarkdown(_ value: String) -> String {
    var result = value.replacingOccurrences(of: "**", with: "").replacingOccurrences(of: "`", with: "")
    let pattern = #"\[([^\]]+)\]\(([^)]+)\)"#
    if let regex = try? NSRegularExpression(pattern: pattern) {
        let range = NSRange(result.startIndex..<result.endIndex, in: result)
        result = regex.stringByReplacingMatches(in: result, range: range, withTemplate: "$1 — $2")
    }
    return result
}

func parseMarkdown(_ markdown: String) -> [Block] {
    var blocks: [Block] = []
    var paragraph: [String] = []
    func flushParagraph() {
        let value = paragraph.joined(separator: " ").trimmingCharacters(in: .whitespacesAndNewlines)
        if !value.isEmpty { blocks.append(Block(text: plainMarkdown(value), style: "body")) }
        paragraph.removeAll(keepingCapacity: true)
    }

    var inCode = false
    for rawLine in markdown.components(separatedBy: .newlines) {
        let line = rawLine.trimmingCharacters(in: .whitespaces)
        // Fenced code (diagram sources, wireframes, prompts): one monospace block per line, spacing preserved.
        if line.hasPrefix("```") {
            flushParagraph()
            inCode.toggle()
            blocks.append(Block(text: " ", style: "codegap"))
            continue
        }
        if inCode {
            let raw = rawLine.replacingOccurrences(of: "\t", with: "    ")
            blocks.append(Block(text: raw.isEmpty ? " " : raw, style: "code"))
            continue
        }
        if line.isEmpty {
            flushParagraph()
        } else if line == "<!-- pagebreak -->" {
            flushParagraph()
            blocks.append(Block(text: "", style: "pagebreak"))
        } else if line == "---" {
            flushParagraph()
        } else if line.hasPrefix("# ") || line.hasPrefix("## ") || line.hasPrefix("### ") || line.hasPrefix("#### ") || line.hasPrefix("##### ") {
            flushParagraph()
            let depth = line.prefix(while: { $0 == "#" }).count
            blocks.append(Block(text: plainMarkdown(String(line.dropFirst(depth + 1))), style: "h\(min(depth, 3))"))
        } else if line.hasPrefix("|"), line.hasSuffix("|") {
            flushParagraph()
            if line.contains("---") { continue }
            let cells = line.split(separator: "|", omittingEmptySubsequences: true).map { $0.trimmingCharacters(in: .whitespaces) }
            blocks.append(Block(text: plainMarkdown(cells.joined(separator: "   •   ")), style: "table"))
        } else if line.hasPrefix("- ") {
            flushParagraph()
            blocks.append(Block(text: "•  " + plainMarkdown(String(line.dropFirst(2))), style: "bullet"))
        } else {
            paragraph.append(line)
        }
    }
    flushParagraph()
    return blocks
}

func attributed(_ text: String, fontName: String, size: CGFloat, foreground: CGColor) -> NSAttributedString {
    let font = CTFontCreateWithName(fontName as CFString, size, nil)
    return NSAttributedString(string: text, attributes: [
        NSAttributedString.Key(kCTFontAttributeName as String): font,
        NSAttributedString.Key(kCTForegroundColorAttributeName as String): foreground,
    ])
}

let inputPath = CommandLine.arguments[1]
let outputPath = CommandLine.arguments[2]
let markdown = try String(contentsOfFile: inputPath, encoding: .utf8)
let blocks = parseMarkdown(markdown)
let outputURL = URL(fileURLWithPath: outputPath)
try FileManager.default.createDirectory(at: outputURL.deletingLastPathComponent(), withIntermediateDirectories: true)
var mediaBox = CGRect(x: 0, y: 0, width: 595.28, height: 841.89)
guard let context = CGContext(outputURL as CFURL, mediaBox: &mediaBox, nil) else {
    fatalError("Could not create PDF at \(outputPath)")
}

let pageWidth: CGFloat = 595.28
let pageHeight: CGFloat = 841.89
let left: CGFloat = 47
let right: CGFloat = 47
let contentWidth = pageWidth - left - right
let topMargin: CGFloat = 72
let bottomMargin: CGFloat = 48
let ink = color(0.09, 0.10, 0.08)
let muted = color(0.34, 0.36, 0.32)
let dim = color(0.48, 0.50, 0.46)
let lime = color(0.46, 0.70, 0.12)
let rule = color(0.78, 0.82, 0.74)
var pageNumber = 0
var cursorY: CGFloat = topMargin

func drawSingleLine(_ text: String, x: CGFloat, top: CGFloat, size: CGFloat, font: String, foreground: CGColor) {
    let line = CTLineCreateWithAttributedString(attributed(text, fontName: font, size: size, foreground: foreground))
    context.textPosition = CGPoint(x: x, y: pageHeight - top - size)
    CTLineDraw(line, context)
}

func startPage() {
    pageNumber += 1
    context.beginPDFPage(nil)
    context.setFillColor(color(1, 1, 1))
    context.fill(CGRect(x: 0, y: 0, width: pageWidth, height: pageHeight))
    drawSingleLine("MIRAS IBRAYEV  /  FULL-STACK SOFTWARE ENGINEER", x: left, top: 27, size: 8, font: "HelveticaNeue-Bold", foreground: muted)
    context.setStrokeColor(lime)
    context.setLineWidth(1.2)
    context.move(to: CGPoint(x: left, y: pageHeight - 48))
    context.addLine(to: CGPoint(x: pageWidth - right, y: pageHeight - 48))
    context.strokePath()
    cursorY = topMargin
}

func finishPage() {
    context.setStrokeColor(rule)
    context.setLineWidth(0.5)
    context.move(to: CGPoint(x: left, y: 34))
    context.addLine(to: CGPoint(x: pageWidth - right, y: 34))
    context.strokePath()
    drawSingleLine("SOFTWARE ENGINEERING PORTFOLIO  •  TSIS #01  •  4 DECEMBER 2026", x: left, top: pageHeight - 26, size: 7.2, font: "HelveticaNeue", foreground: dim)
    drawSingleLine("PAGE \(pageNumber)", x: pageWidth - right - 42, top: pageHeight - 26, size: 7.2, font: "HelveticaNeue", foreground: dim)
    context.endPDFPage()
}

func metrics(for style: String) -> (font: String, size: CGFloat, color: CGColor, before: CGFloat, after: CGFloat) {
    switch style {
    case "h1": return ("HelveticaNeue-Bold", 22, ink, 0, 10)
    case "h2": return ("HelveticaNeue-Bold", 15, ink, 12, 6)
    case "h3": return ("HelveticaNeue-Bold", 11, lime, 8, 3)
    case "bullet": return ("HelveticaNeue", 9.1, ink, 0, 2.5)
    case "table": return ("HelveticaNeue", 8, muted, 0, 4)
    case "code": return ("Menlo-Regular", 6.6, muted, 0, 0)
    case "codegap": return ("HelveticaNeue", 3, muted, 0, 0)
    default: return ("HelveticaNeue", 9.1, ink, 0, 5)
    }
}

startPage()
for (index, block) in blocks.enumerated() {
    if block.style == "pagebreak" {
        finishPage()
        startPage()
        continue
    }
    let style = metrics(for: block.style)
    let text = attributed(block.text, fontName: style.font, size: style.size, foreground: style.color)
    let framesetter = CTFramesetterCreateWithAttributedString(text)
    let suggested = CTFramesetterSuggestFrameSizeWithConstraints(
        framesetter,
        CFRange(location: 0, length: text.length),
        nil,
        CGSize(width: contentWidth, height: 10000),
        nil
    )
    let height = max(style.size * 1.35, ceil(suggested.height) + 2)
    var keepWithHeading: CGFloat = 0
    if block.style.hasPrefix("h"), index + 1 < blocks.count, blocks[index + 1].style != "pagebreak" {
        let next = blocks[index + 1]
        let nextStyle = metrics(for: next.style)
        let nextText = attributed(next.text, fontName: nextStyle.font, size: nextStyle.size, foreground: nextStyle.color)
        let nextFramesetter = CTFramesetterCreateWithAttributedString(nextText)
        let nextSuggested = CTFramesetterSuggestFrameSizeWithConstraints(
            nextFramesetter,
            CFRange(location: 0, length: nextText.length),
            nil,
            CGSize(width: contentWidth, height: 10000),
            nil
        )
        keepWithHeading = ceil(nextSuggested.height) + nextStyle.after
    }
    if cursorY + style.before + height + style.after + keepWithHeading > pageHeight - bottomMargin {
        finishPage()
        startPage()
    }
    cursorY += style.before
    let rect = CGRect(x: left, y: pageHeight - cursorY - height, width: contentWidth, height: height)
    let path = CGPath(rect: rect, transform: nil)
    let frame = CTFramesetterCreateFrame(framesetter, CFRange(location: 0, length: text.length), path, nil)
    CTFrameDraw(frame, context)
    cursorY += height + style.after
}
finishPage()
context.closePDF()
print("Created \(outputPath) (\(pageNumber) pages)")
