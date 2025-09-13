import { useState } from "react";
import { useForm } from "react-hook-form";
import "./progressBar.scss";

const ProgressBar = () => {

    const [progressStart, setProgressStart] = useState();

    const { handleSubmit, register } = useForm();

    let i = 0;

    const startProgress = (data) => {
        const progressTime = data.timeDuration;
        if (i === 0) {
            setProgressStart(true);
            i = 1;
            const elem = document.getElementById("progressBar");
            let width = 0;
            const id = setInterval(frame, 1000);

            function frame() {
                if (width >= progressTime) {
                    clearInterval(id);
                    i = 0;
                } else {
                    width++;
                    elem.style.width = width + "%";
                    elem.innerHTML = width + "%";
                }
            }
        }
        setProgressStart(false);
    }

    return (
        <>

            <h1>
                Progress Bar
            </h1>
            <form onSubmit={handleSubmit(startProgress)}>
                <div>
                    <input type="number" {...register("timeDuration")} placeholder="Enter time in seconds" className="input-style" disabled={progressStart} />
                </div>
                <div className="progressBar">
                    <div className="bar" id="progressBar"></div>
                </div>
                <div>
                    <button type="submit" className="start-button" disabled={progressStart}>
                        Start
                    </button>
                </div>
            </form>
        </>
    )
}

export default ProgressBar;