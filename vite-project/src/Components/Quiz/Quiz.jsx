 import React, { useRef, useState } from 'react'
import './Quiz.css'
import { data } from "../../assets/Data"

const Quiz = () => {

    let [index, setindex] = useState(0);
    let [question, Setquestion] = useState(data[index]);
    let [lock, setlock] = useState(false);
    let [score, setscore] = useState(0);
    let [result, setresult] = useState(false)

    let option1 = useRef(null);
    let option2 = useRef(null);
    let option3 = useRef(null);
    let option4 = useRef(null);

    let option_array = [option1, option2, option3, option4];

    const checkAnswer = (e, ans) => {

        if (!lock) {

            if (question.answer === ans) {
                e.target.classList.add("correct");
                setscore(prev => prev + 1);
            }

            else {
                e.target.classList.add("wrong");

                // show correct answer
                option_array.forEach((option) => {
                    if (option.current.innerHTML === question.answer) {
                        option.current.classList.add("correct");
                    }
                })
            }

            setlock(true);
        }
    }

    const next = () => {

        if (lock === true) {

            if (index === data.length - 1) {
                setresult(true);
                return;
            }

            let newIndex = index + 1;
            setindex(newIndex);
            Setquestion(data[newIndex]);
            setlock(false);

            option_array.forEach((option) => {
                option.current.classList.remove("wrong");
                option.current.classList.remove("correct");
            });
        }
    }

    const reset = () => {
        setindex(0);
        Setquestion(data[0]);
        setscore(0);
        setlock(false);
        setresult(false);
    }

    return (
        <>
            <div className="container">

                <h1>Quiz App</h1>
                <hr />

                {!result ?

                    <>
                        <h2>
                            {index + 1}. {question.question}
                        </h2>

                        <ul>
                            <li ref={option1} onClick={(e) => checkAnswer(e, question.options[0])}>{question.options[0]}</li>
                            <li ref={option2} onClick={(e) => checkAnswer(e, question.options[1])}>{question.options[1]}</li>
                            <li ref={option3} onClick={(e) => checkAnswer(e, question.options[2])}>{question.options[2]}</li>
                            <li ref={option4} onClick={(e) => checkAnswer(e, question.options[3])}>{question.options[3]}</li>
                        </ul>

                        <br />

                        <button onClick={next}>Next</button>

                        <div className="index">
                            {index + 1} of {data.length} Questions
                        </div>
                    </>

                    :

                    <>
                        <h2>You scored {score} out of {data.length}</h2>

                        {score === data.length && <p>Excellent 🎉</p>}
                        {score >= data.length / 2 && score < data.length && <p>Good 👍</p>}
                        {score < data.length / 2 && <p>Keep Practicing 💪</p>}

                        <button onClick={reset}>Restart Quiz</button>
                    </>
                }

            </div>
        </>
    )
}

export default Quiz