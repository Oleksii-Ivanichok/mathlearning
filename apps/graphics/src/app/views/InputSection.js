import React, {useContext, useEffect, useState} from 'react';
import InputAreaContext from "../context/InputAreaContext";
import {sumbitToCalc} from "../api/apiClient";
import Graphics from "./molecules/Graphics";

InputSection.defaultProps = {
    sectionId: 0,
    addSection: () => {
    }
}

//TODO: implement addSection
function InputSection({sectionId, addSection}) {
    const {userInput, setInput} = useContext(InputAreaContext)
    const [latexOutput, setLatexOutput] = useState("");
    const [isError, setIsError] = useState(false);

    useEffect(() => {
      handleStart();
    }, [userInput])

    const handleStart = async () => {
        setIsError(false);
        const body =
            {
                sectionId: sectionId,
                task: userInput.replace(/\\{2}/g, "\\").replace(/\\n/g, "\n")
            };
        try {
            await sumbitToCalc(body).then((resp) => {
                console.log(resp)
                if (resp.status === "ERROR") {
                    showError(resp.errorMsg);
                } else {
                    setLatexOutput(resp);
                }

            });
        } catch (e) {
            showError(e.message)
        }
    }

    const [error, setError] = useState(null);
    const showError = (error) => {
        setError(error)
        setIsError(true)
        let images = document.querySelectorAll("#graph-additional-img")
        while(images.length > 0) {
            images[0].parentNode.removeChild(images[0]);
        }
    }

    return (
      <div>
        {!isError && <Graphics response={latexOutput} />}
      </div>
    );
}

export default InputSection;
