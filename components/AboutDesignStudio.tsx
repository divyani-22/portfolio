"use client"
import * as React from "react"

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1120
 * @framerIntrinsicHeight 790
 */
export default function AboutDesignStudio(props: any) {
    const {
        statement = "I’m Divyani. I turn real-world problems into AI products that",
        highlight = "actually ship.",
        skills = "Machine Learning | Flutter Apps | Full-Stack Web | Open Source",
        ink = "#17120F",
        paper = "#FFF4F7",
        cream = "#FFFBF5",
        pink = "#FF4D9D",
        lime = "#DDF35B",
        blue = "#A9E6FF",
        softPink = "#FFC9E2",
        purple = "#6A45FF",
        maxSize = 58,
        duration = 5.8,
        floatInspector = false,
        style,
    } = props
    const canvas = false
    const root = React.useRef<HTMLDivElement>(null)
    const art = React.useRef<HTMLDivElement>(null)
    const outline = React.useRef<SVGPathElement>(null)
    const type = React.useRef<HTMLDivElement>(null)
    const inspector = React.useRef<HTMLDivElement>(null)
    const [p, setP] = React.useState(canvas ? 1 : 0),
        [width, setWidth] = React.useState(1120),
        [motion, setMotion] = React.useState(false)
    const [replayed, setReplayed] = React.useState(false)
    const clamp = (v: number) => Math.max(0, Math.min(1, v))
    const ramp = (v: number, a: number, b: number) => clamp((v - a) / (b - a))
    const smooth = (v: number) => {
        const x = clamp(v)
        return x * x * (3 - 2 * x)
    }
    const mix = (a: number, b: number, x: number) => a + (b - a) * x
    React.useEffect(() => {
        const el = root.current
        if (!el) return
        const resize = () => setWidth(el.clientWidth || 1120)
        resize()
        const ro =
            typeof ResizeObserver !== "undefined"
                ? new ResizeObserver(resize)
                : null
        ro?.observe(el)
        if (canvas || typeof window === "undefined")
            return () => ro?.disconnect()
        const media = window.matchMedia("(prefers-reduced-motion: reduce)")
        if (media.matches) return () => ro?.disconnect()
        setMotion(true)
        let raf = 0,
            elapsed = 0,
            last = 0,
            visible = false,
            done = false
        const tick = (now: number) => {
            raf = 0
            if (done || !visible || document.hidden) return
            if (last) elapsed += Math.min(50, now - last)
            last = now
            const value = clamp(elapsed / (Math.max(0.1, duration) * 1000))
            setP(value)
            if (value < 1) raf = requestAnimationFrame(tick)
        }
        const start = () => {
            if (
                visible &&
                !document.hidden &&
                !raf &&
                elapsed < duration * 1000
            ) {
                last = 0
                raf = requestAnimationFrame(tick)
            }
        }
        const observer = new IntersectionObserver(
            (entries) => {
                visible = entries.some((e) => e.isIntersecting)
                if (visible) start()
                else {
                    cancelAnimationFrame(raf)
                    raf = 0
                    last = 0
                }
            },
            { threshold: 0.15 }
        )
        observer.observe(art.current || el)
        const visibility = () => {
            if (document.hidden) {
                cancelAnimationFrame(raf)
                raf = 0
                last = 0
            } else start()
        }
        document.addEventListener("visibilitychange", visibility)
        return () => {
            done = true
            cancelAnimationFrame(raf)
            observer.disconnect()
            ro?.disconnect()
            document.removeEventListener("visibilitychange", visibility)
        }
    }, [canvas, duration])
    const progress = canvas || replayed ? 1 : motion ? p : 1
    const bgDraw = smooth(ramp(progress, 0.055, 0.25)),
        bgReveal = smooth(ramp(progress, 0.25, 0.34))
    const textDraw = smooth(ramp(progress, 0.34, 0.47)),
        textReveal = smooth(ramp(progress, 0.47, 0.54))
    const sizeProgress = smooth(ramp(progress, 0.56, 0.69)),
        weightProgress = smooth(ramp(progress, 0.7, 0.82)),
        colorProgress = smooth(ramp(progress, 0.83, 0.93))
    const finish = smooth(ramp(progress, 0.91, 1))
    const phone = width < 560,
        tablet = width < 900
    const floatPanel = floatInspector && width >= 650
    const finalSize = Math.min(
        maxSize,
        phone
            ? Math.max(24, width * 0.087)
            : tablet
              ? Math.max(35, width * 0.064)
              : width * 0.057
    )
    const size = mix(finalSize * 0.7, finalSize, sizeProgress)
    const weight = mix(400, 850, weightProgress)
    const tracking = mix(-0.015, -0.06, weightProgress)
    const lineHeight = mix(1.23, 1.08, sizeProgress)
    const stage =
        progress < 0.34
            ? "Canvas"
            : progress < 0.56
              ? "Select text"
              : progress < 0.7
                ? "Size"
                : progress < 0.83
                  ? "Weight"
                  : progress < 0.94
                    ? "Color"
                    : "Ready"
    const mono = "'JetBrains Mono',monospace"
    const tags = String(skills)
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 6)
    const label = (s: string) => (
        <span
            style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: ".075em",
                textTransform: "uppercase",
            }}
        >
            {s}
        </span>
    )
    const row = (name: string, value: string, active: boolean) => (
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8,
                padding: "7px 9px",
                borderRadius: 6,
                background: active ? lime : "transparent",
                color: active ? ink : cream,
                border: "1px solid " + (active ? lime : "transparent"),
                fontSize: 11,
                lineHeight: 1.2,
            }}
        >
            <span style={{ opacity: active ? 1 : 0.72 }}>{name}</span>
            <strong style={{ fontWeight: 650, whiteSpace: "nowrap" }}>
                {value}
            </strong>
        </div>
    )
    const pointer = (
        color: string,
        name: string,
        left: string,
        top: string,
        opacity: number
    ) => (
        <div
            aria-hidden="true"
            className="about-pointer"
            style={{
                position: "absolute",
                left,
                top,
                opacity,
                pointerEvents: "none",
                zIndex: 9,
                display: "flex",
                gap: 2,
                alignItems: "flex-start",
                transform: "translate(-2px,-2px)",
            }}
        >
            <svg
                width={phone ? 20 : 27}
                height={phone ? 24 : 31}
                viewBox="0 0 31 36"
            >
                <path
                    d="M3 2L28 22L16 23L11 34L3 2Z"
                    fill={color}
                    stroke={ink}
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
            </svg>
            <span
                style={{
                    font: "700 10px/1 Inter,sans-serif",
                    color: ink,
                    background: color,
                    border: "1px solid " + ink,
                    borderRadius: 5,
                    padding: "5px 7px",
                    marginTop: 20,
                    whiteSpace: "nowrap",
                    position: "absolute",
                    right: parseFloat(left) > 75 ? 27 : undefined,
                    left: parseFloat(left) > 75 ? undefined : 24,
                }}
            >
                {name}
            </span>
        </div>
    )
    const selection = (color: string, draw: number, opacity: number) => (
        <div
            aria-hidden="true"
            style={{
                position: "absolute",
                inset: 0,
                border: "2px solid " + color,
                borderRadius: 3,
                transform:
                    "scale(" +
                    Math.max(0.005, draw) +
                    "," +
                    Math.max(0.005, draw) +
                    ")",
                transformOrigin: "top left",
                opacity,
                pointerEvents: "none",
                zIndex: 4,
            }}
        >
            {[
                ["-5px", "-5px"],
                ["calc(100% - 4px)", "-5px"],
                ["-5px", "calc(100% - 4px)"],
                ["calc(100% - 4px)", "calc(100% - 4px)"],
            ].map(([left, top], i) => (
                <span
                    key={i}
                    style={{
                        position: "absolute",
                        left,
                        top,
                        width: 9,
                        height: 9,
                        background: cream,
                        border: "2px solid " + color,
                        boxSizing: "border-box",
                    }}
                />
            ))}
        </div>
    )
    const drawPoint = outline.current
        ? outline.current.getPointAtLength(
              outline.current.getTotalLength() * bgDraw
          )
        : { x: 92, y: 99 }
    const bgOpacity =
        smooth(ramp(progress, 0.01, 0.055)) *
        (1 - smooth(ramp(progress, 0.3, 0.36)))
    const typeOpacity =
        smooth(ramp(progress, 0.3, 0.34)) *
        (1 - smooth(ramp(progress, 0.93, 0.98)))
    const panelCursorX = mix(
        mix(87, 39, smooth(ramp(progress, 0.68, 0.71))),
        87,
        smooth(ramp(progress, 0.81, 0.84))
    )
    const panelCursorY = mix(
        mix(47, 67, smooth(ramp(progress, 0.68, 0.71))),
        85,
        smooth(ramp(progress, 0.81, 0.84))
    )
    return (
        <section
            ref={root}
            className="milo-about-studio"
            style={{
                ...style,
                width: "100%",
                height: "auto",
                position: "relative",
                fontFamily: "Inter,sans-serif",
                color: ink,
                containerType: "inline-size",
                "--milo-ink": ink,
                boxSizing: "border-box",
                overflow: "visible",
            }}
        >
            <style>
                {
                    ".milo-about-studio *{box-sizing:border-box}.milo-about-studio h2:not(.about-section-heading){text-wrap:balance}.milo-about-studio .about-skills{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}.milo-about-studio .about-skill{transition:transform .25s cubic-bezier(.22,1,.36,1),box-shadow .25s cubic-bezier(.22,1,.36,1)}@media(hover:hover) and (pointer:fine){.milo-about-studio .about-skill:hover{transform:translateY(-5px) rotate(0deg)!important;box-shadow:4px 6px 0 var(--milo-ink)!important}}@container(max-width:560px){.milo-about-studio .about-pointer span{display:none}.milo-about-studio .about-skills{gap:8px}}@media(prefers-reduced-motion:reduce){.milo-about-studio .about-pointer{display:none}.milo-about-studio *{transition:none!important}}"
                }
            </style>
            <div
                style={{
                    position: "relative",
                    background: paper,
                    backgroundImage:
                        "radial-gradient(color-mix(in srgb, " +
                        ink +
                        " 15%, transparent) 1px, transparent 1px)",
                    backgroundSize: phone ? "17px 17px" : "22px 22px",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "visible",
                    padding: "0",
                    border: "1.5px solid " + ink,
                    borderRadius: phone ? 18 : 24,
                    boxShadow: "5px 5px 0 " + softPink,
                }}
            >
                <div
                    style={{
                        position: "relative",
                        height: floatPanel ? 0 : "auto",
                        display: "flex",
                        order: floatPanel ? 0 : 1,
                        justifyContent: "flex-end",
                        marginBottom: floatPanel ? 0 : 12,
                        padding: floatPanel
                            ? 0
                            : phone
                              ? "12px 12px 0"
                              : "14px 16px 0",
                    }}
                >
                    <div
                        ref={inspector}
                        style={{
                            position: floatPanel ? "absolute" : "relative",
                            bottom: floatPanel ? 40 : undefined,
                            right: floatPanel ? 0 : undefined,
                            zIndex: 12,
                            width: !floatPanel ? "100%" : tablet ? 280 : 340,
                            flexShrink: 0,
                            background: ink,
                            color: cream,
                            border: "2px solid " + ink,
                            borderRadius: 14,
                            boxShadow: "4px 4px 0 " + pink,
                            overflow: "visible",
                            padding: 9,
                            fontFamily: "'JetBrains Mono',monospace",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 8,
                                padding: "5px 6px 9px",
                                borderBottom: "1px solid #ffffff32",
                                fontSize: 11,
                            }}
                        >
                            <span>
                                <b style={{ color: pink }}>T</b> Type inspector
                            </span>
                            <span
                                style={{
                                    background: lime,
                                    color: ink,
                                    padding: "4px 7px",
                                    borderRadius: 5,
                                    fontSize: 10,
                                    fontWeight: 700,
                                }}
                            >
                                {stage}
                            </span>
                        </div>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: 1,
                                paddingTop: 5,
                            }}
                        >
                            {row("Typeface", "Inter", false)}
                            {row(
                                "Size",
                                Math.round(size) + " px",
                                stage === "Size"
                            )}
                            {row(
                                "Weight",
                                String(Math.round(weight)),
                                stage === "Weight"
                            )}
                            {row(
                                "Leading",
                                Math.round(lineHeight * 100) + "%",
                                false
                            )}
                            {row(
                                "Tracking",
                                Math.round(tracking * 1000) / 10 + "%",
                                false
                            )}
                            {row(
                                "Accent",
                                progress < 0.83 ? "None" : "Lime",
                                stage === "Color"
                            )}
                        </div>
                        {progress >= 0.54 &&
                            progress < 0.97 &&
                            pointer(
                                blue,
                                "STYLE",
                                panelCursorX + "%",
                                panelCursorY + "%",
                                1 - finish
                            )}
                    </div>
                </div>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        order: floatPanel ? 1 : 0,
                        gap: 8,
                        padding: phone ? "10px 12px" : "11px 16px",
                        borderBottom: "1px solid " + ink,
                        background: cream,
                        borderRadius: phone ? "17px 17px 0 0" : "23px 23px 0 0",
                        fontFamily: mono,
                        fontSize: phone ? 10 : 11,
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            minWidth: 0,
                        }}
                    >
                        <span
                            style={{
                                display: "inline-flex",
                                gap: 4,
                                alignItems: "center",
                                flexShrink: 0,
                            }}
                        >
                            {[pink, lime, blue].map((c, i) => (
                                <span
                                    key={i}
                                    style={{
                                        width: 8,
                                        height: 8,
                                        border: "1px solid " + ink,
                                        borderRadius: 99,
                                        background: c,
                                    }}
                                />
                            ))}
                        </span>
                        <span
                            style={{
                                fontWeight: 650,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                            }}
                        >
                            about.divyani
                        </span>
                    </div>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            flexShrink: 0,
                        }}
                    >
                        {!phone && (
                            <span style={{ opacity: 0.65, marginRight: 4 }}>
                                PERSONAL CANVAS
                            </span>
                        )}
                        <span
                            style={{
                                padding: "4px 7px",
                                border: "1px solid " + ink,
                                borderRadius: 5,
                                background: lime,
                                fontWeight: 600,
                            }}
                        >
                            01 / 01
                        </span>
                        <span
                            aria-hidden="true"
                            style={{
                                display: "grid",
                                placeItems: "center",
                                width: 23,
                                height: 23,
                                border: "1px solid " + ink,
                                borderRadius: 5,
                                background: softPink,
                            }}
                        >
                            <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke={ink}
                                strokeWidth="1.7"
                                strokeLinecap="round"
                            >
                                <path d="M5 12h14M12 5v14" />
                            </svg>
                        </span>
                    </div>
                </div>
                <div
                    role="group"
                    aria-label="My tech toolkit"
                    style={{
                        order: 2,
                        padding: phone ? "14px 12px 0" : "18px 20px 0",
                        background: "transparent",
                        position: "relative",
                        zIndex: 2,
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 8,
                            marginBottom: phone ? 8 : 10,
                            font: "500 10px/1.2 " + mono,
                            opacity: 0.7,
                        }}
                    >
                        <span
                            style={{ height: 1, width: 24, background: ink }}
                        />{" "}
                        MY TECH TOOLKIT{" "}
                        <span
                            style={{ height: 1, width: 24, background: ink }}
                        />
                    </div>
                    <div
                        className="about-skills"
                        style={{
                            padding: "0 2px 4px",
                            display: phone ? "grid" : "flex",
                            gridTemplateColumns: phone
                                ? "repeat(2,minmax(0,1fr))"
                                : undefined,
                        }}
                    >
                        {tags.map((tag, i) => {
                            const reveal = smooth(
                                ramp(
                                    progress,
                                    0.88 + i * 0.012,
                                    0.95 + i * 0.009
                                )
                            )
                            return (
                                <span
                                    key={i}
                                    className="about-skill"
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: phone ? 6 : 8,
                                        justifyContent: "center",
                                        minWidth: 0,
                                        background: [
                                            lime,
                                            blue,
                                            softPink,
                                            pink,
                                        ][i % 4],
                                        color: ink,
                                        border: "2px solid " + ink,
                                        borderRadius: 12,
                                        boxShadow: "3px 3px 0 " + ink,
                                        padding: phone ? "8px 5px" : "9px 13px",
                                        fontSize: phone ? 12 : tablet ? 14 : 16,
                                        fontWeight: 750,
                                        letterSpacing: "-.035em",
                                        opacity: reveal,
                                        transform:
                                            "translateY(" +
                                            (1 - reveal) * 10 +
                                            "px) rotate(" +
                                            (i % 2 ? 1 : -1) +
                                            "deg)",
                                    }}
                                >
                                    <span
                                        aria-hidden="true"
                                        style={{
                                            fontSize: phone ? 16 : 20,
                                            lineHeight: 1,
                                        }}
                                    >
                                        {i % 4 === 3 ? (
                                            <svg
                                                aria-hidden="true"
                                                viewBox="0 0 256 256"
                                                style={{
                                                    width: "1em",
                                                    height: "1em",
                                                    verticalAlign: "-0.1em",
                                                    display: "inline-block",
                                                }}
                                            >
                                                <path
                                                    d="M56 200L192 64M88 64H192V168"
                                                    stroke="currentColor"
                                                    strokeWidth="16"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    fill="none"
                                                />
                                            </svg>
                                        ) : (
                                            ["✳", "◎", "✦"][i % 4]
                                        )}
                                    </span>
                                    {tag}
                                </span>
                            )
                        })}
                    </div>
                </div>
                <div
                    ref={art}
                    style={{
                        position: "relative",
                        order: 3,
                        minHeight: phone ? 310 : tablet ? 350 : 420,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: phone
                            ? "44px 29px"
                            : tablet
                              ? "67px 64px"
                              : "75px 100px",
                        isolation: "isolate",
                    }}
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 1000 370"
                        preserveAspectRatio="none"
                        style={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            zIndex: -1,
                            overflow: "visible",
                            pointerEvents: "none",
                        }}
                    >
                        <path
                            d="M92 99 Q60 53 158 43 C320 10 457 49 564 32 C727 8 875 22 911 76 Q977 99 946 184 C923 222 969 287 866 311 C728 352 595 322 464 341 C302 362 155 339 98 289 C32 239 74 192 62 150 Q53 112 92 99Z"
                            fill={softPink}
                            stroke={ink}
                            strokeWidth="1.15"
                            vectorEffect="non-scaling-stroke"
                            opacity={bgReveal}
                            transform="translate(8 9)"
                        />
                        <path
                            ref={outline}
                            d="M92 99 Q60 53 158 43 C320 10 457 49 564 32 C727 8 875 22 911 76 Q977 99 946 184 C923 222 969 287 866 311 C728 352 595 322 464 341 C302 362 155 339 98 289 C32 239 74 192 62 150 Q53 112 92 99Z"
                            fill={cream}
                            fillOpacity={bgReveal}
                            stroke={ink}
                            strokeWidth="2"
                            vectorEffect="non-scaling-stroke"
                            pathLength={1}
                            strokeDasharray={bgDraw >= 0.999 ? "none" : "1 1"}
                            strokeDashoffset={1 - bgDraw}
                            strokeLinecap="round"
                            opacity={smooth(ramp(progress, 0.04, 0.08))}
                        />
                        <g
                            opacity={bgReveal}
                            fill="none"
                            stroke={purple}
                            strokeWidth="1.6"
                            vectorEffect="non-scaling-stroke"
                        >
                            <path
                                d="M28 80 C-5 18 99 8 120 32"
                                strokeDasharray="5 7"
                            />
                            <path
                                d="M902 332 C984 358 1003 301 968 277"
                                strokeDasharray="5 7"
                            />
                        </g>
                        <g
                            opacity={bgReveal * 0.75}
                            fill="none"
                            stroke={ink}
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        >
                            <path
                                d="M151 63q42 -10 77 -9 M774 310q32 -2 65 -12"
                                strokeDasharray="2 5"
                            />
                            <path d="M36 192l10 -4 M38 202l11 1 M947 119l10 -7 M949 129l12 -2" />
                        </g>
                        <g opacity={bgReveal} fill={ink}>
                            <circle cx="93" cy="132" r="3" />
                            <circle cx="909" cy="219" r="3" />
                            <circle cx="925" cy="232" r="2" />
                            <circle cx="78" cy="147" r="2" />
                        </g>
                    </svg>
                    {[
                        [lime, phone ? "4%" : "6%", "2%", -12],
                        [pink, phone ? "85%" : "86%", "78%", 12],
                    ].map(([fill, left, top, angle], i) => (
                        <svg
                            key={i}
                            aria-hidden="true"
                            viewBox="0 0 64 64"
                            style={{
                                position: "absolute",
                                left: String(left),
                                top: String(top),
                                width: phone ? 38 : tablet ? 52 : 74,
                                height: phone ? 38 : tablet ? 52 : 74,
                                transform:
                                    "rotate(" +
                                    angle +
                                    "deg) scale(" +
                                    mix(
                                        0.65,
                                        1,
                                        smooth(
                                            ramp(
                                                progress,
                                                0.25 + i * 0.035,
                                                0.42 + i * 0.035
                                            )
                                        )
                                    ) +
                                    ")",
                                opacity: smooth(
                                    ramp(
                                        progress,
                                        0.25 + i * 0.035,
                                        0.42 + i * 0.035
                                    )
                                ),
                                pointerEvents: "none",
                                zIndex: 1,
                                overflow: "visible",
                            }}
                        >
                            <path
                                d="M32 3 L40 22 L61 24 L45 38 L49 59 L32 48 L15 59 L19 38 L3 24 L24 22 Z"
                                fill={String(fill)}
                                stroke={ink}
                                strokeWidth="1.8"
                                strokeLinejoin="round"
                            />
                        </svg>
                    ))}
                    {!phone && (
                        <>
                            <div
                                aria-hidden="true"
                                style={{
                                    position: "absolute",
                                    top: "6%",
                                    right: "8%",
                                    background: blue,
                                    border: "1.5px solid " + ink,
                                    borderRadius: 7,
                                    padding: "7px 11px",
                                    boxShadow: "2px 3px 0 " + ink,
                                    font: "600 10px/1.25 " + mono,
                                    transform: "rotate(4deg)",
                                    opacity: finish,
                                    zIndex: 3,
                                }}
                            >
                                IDEA → PRODUCT
                            </div>
                            <div
                                aria-hidden="true"
                                style={{
                                    position: "absolute",
                                    bottom: "5%",
                                    left: "6%",
                                    background: lime,
                                    border: "1.5px solid " + ink,
                                    borderRadius: 6,
                                    padding: "6px 9px",
                                    boxShadow: "2px 3px 0 " + ink,
                                    font: "600 10px/1.25 " + mono,
                                    transform: "rotate(-5deg)",
                                    opacity: finish,
                                    zIndex: 3,
                                }}
                            >
                                ✳ BUILD · LEARN · SHIP
                            </div>
                        </>
                    )}
                    {progress < 0.36 &&
                        pointer(
                            purple,
                            "DRAW",
                            drawPoint.x / 10 + "%",
                            drawPoint.y / 3.7 + "%",
                            bgOpacity
                        )}
                    <div
                        ref={type}
                        style={{
                            position: "relative",
                            width: "100%",
                            maxWidth: 900,
                            textAlign: "center",
                            padding: phone ? "12px 4px" : "15px 10px",
                            opacity: textReveal,
                            transform:
                                "translateY(" + (1 - textReveal) * 8 + "px)",
                        }}
                    >
                        <h2
                            style={{
                                fontFamily: "Inter,sans-serif",
                                fontSize: size,
                                fontWeight: weight,
                                letterSpacing: tracking + "em",
                                lineHeight,
                                margin: 0,
                                overflowWrap: "anywhere",
                            }}
                        >
                            {statement}{" "}
                            <span
                                style={{
                                    color: ink,
                                    background:
                                        "color-mix(in srgb, " +
                                        lime +
                                        " " +
                                        Math.round(colorProgress * 100) +
                                        "%, transparent)",
                                    boxDecorationBreak: "clone",
                                    WebkitBoxDecorationBreak: "clone",
                                    borderRadius: 5,
                                    padding:
                                        colorProgress > 0.01
                                            ? ".01em .13em .05em"
                                            : "0",
                                    boxShadow:
                                        colorProgress > 0.9
                                            ? "3px 3px 0 " + ink
                                            : "none",
                                    border:
                                        colorProgress > 0.9
                                            ? "1px solid " + ink
                                            : "1px solid transparent",
                                }}
                            >
                                {highlight}
                            </span>
                        </h2>
                    </div>
                    <div
                        aria-hidden="true"
                        style={{
                            position: "absolute",
                            inset: phone ? "35px 10px" : "45px 85px",
                            pointerEvents: "none",
                        }}
                    >
                        {selection(pink, textDraw, typeOpacity)}
                        {progress >= 0.3 &&
                            progress < 0.56 &&
                            pointer(
                                pink,
                                "TYPE",
                                mix(96, 0, smooth(ramp(progress, 0.3, 0.34))) *
                                    (1 - textDraw) +
                                    textDraw * 100 +
                                    "%",
                                mix(0, 100, textDraw) + "%",
                                typeOpacity
                            )}
                    </div>
                </div>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: 8,
                        order: 4,
                        padding: phone ? "11px 12px" : "12px 16px",
                        font: "500 10px/1.2 'JetBrains Mono',monospace",
                        background: cream,
                        borderTop: "1px solid " + ink,
                        borderRadius: phone ? "0 0 17px 17px" : "0 0 23px 23px",
                        opacity: 1,
                    }}
                >
                    <span
                        style={{
                            width: 7,
                            height: 7,
                            borderRadius: 99,
                            background: progress >= 0.9 ? lime : pink,
                        }}
                    />
                    {progress >= 0.9
                        ? "COMPOSITION READY"
                        : "BUILDING COMPOSITION"}
                    <span
                        style={{
                            width: 64,
                            height: 4,
                            background: softPink,
                            borderRadius: 99,
                            overflow: "hidden",
                        }}
                    >
                        <span
                            style={{
                                display: "block",
                                width: Math.round(progress * 100) + "%",
                                height: "100%",
                                background: ink,
                            }}
                        />
                    </span>
                    {Math.round(progress * 100)}%
                </div>
            </div>
            {!canvas && motion && (
                <button
                    type="button"
                    onClick={() => setReplayed((v) => !v)}
                    style={{
                        display: "block",
                        margin: "16px auto 0",
                        border: 0,
                        background: "transparent",
                        color: ink,
                        font: "500 12px Inter,sans-serif",
                        textDecoration: "underline",
                        padding: 8,
                        cursor: "pointer",
                    }}
                >
                    {replayed ? "Enable animation" : "Skip animation"}
                </button>
            )}
        </section>
    )
}
