import {ImageResponse} from "next/og";

export const alt = "Allan Muli | Developer Portfolio";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";

export default function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "80px",
                    backgroundColor: "#111716",
                    backgroundImage:
                        "radial-gradient(circle at 85% 20%, rgba(60, 110, 113, 0.45), transparent 55%), radial-gradient(circle at 15% 85%, rgba(142, 124, 147, 0.25), transparent 50%)",
                    color: "#F2F5F4",
                    fontFamily: "sans-serif",
                }}
            >
                <div
                    style={{
                        fontSize: 22,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "#52969A",
                        marginBottom: 20,
                    }}
                >
                    Aspiring Software Engineer
                </div>
                <div
                    style={{
                        fontSize: 76,
                        fontWeight: 700,
                        lineHeight: 1.1,
                        marginBottom: 24,
                    }}
                >
                    Allan Muli
                </div>
                <div
                    style={{
                        fontSize: 30,
                        color: "rgba(242, 245, 244, 0.72)",
                        maxWidth: 820,
                    }}
                >
                    Building clean, fast software and web applications.
                </div>
                <div
                    style={{
                        marginTop: "auto",
                        fontSize: 22,
                        color: "#52969A",
                    }}
                >
                    allan-muli-portfolio.vercel.app
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
