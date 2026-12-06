import { FunctionComponent } from "react";
import './greeting.css';

const WelcomeText: FunctionComponent = () => {
    return (
        <div className="greeting-welcome">
            <span className="main-text">Hi.</span>
            <br />
            <span className="sub-text">I'm UNordic. </span>
            <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                marginTop: "12px",
                flexWrap: "wrap"
            }}>
                <img
                    src="https://github.com/twitter/twemoji/blob/master/assets/72x72/1f1f5-1f1f1.png?raw=true"
                    alt="Poland"
                    width={42}
                    height={42}
                    style={{
                        borderRadius: "4px",
                        objectFit: "contain"
                    }}
                />
                <img
                    src="/assets/apple.svg"
                    alt="Apple"
                    width={36}
                    height={36}
                    style={{ filter: "brightness(0) invert(1)" }}
                />
                <img
                    src="/assets/heliumbrowser.svg"
                    alt="Helium"
                    width={36}
                    height={36}
                    style={{ objectFit: "contain" }}
                />
            </div>
        </div>
    );
};

export default WelcomeText;
