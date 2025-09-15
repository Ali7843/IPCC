const quizzes = {
    1: [
        {
            question: "What is the primary purpose of the Infection Prevention and Control (IPC) program?",
            options: [
                "To manage hospital finances",
                "To establish guidelines for IPC evaluation of clinical and non-clinical departments",
                "To organize staff social events",
                "To procure medical equipment"
            ],
            answer: 1
        },
        {
            question: "Who conducts monthly assessments of compliance with IPC policies and procedures?",
            options: [
                "The Chief Executive Officer",
                "The Department Head",
                "The Infection Preventionist",
                "The Human Resources Department"
            ],
            answer: 2
        },
        {
            question: "Which of the following is NOT a clinical area covered by IPC evaluations?",
            options: [
                "Inpatient Nursing Units",
                "Operating Room",
                "Laundry",
                "Emergency Room"
            ],
            answer: 2
        }
    ],
    2: [
        {
            question: "What are bloodborne pathogens?",
            options: [
                "Bacteria found in soil",
                "Disease-producing microorganisms present in human blood and other potentially infectious materials",
                "Viruses transmitted through air",
                "Fungi found on skin"
            ],
            answer: 1
        },
        {
            question: "What is the immediate action for a sharps injury?",
            options: [
                "Continue working and report later",
                "Wash the site liberally with antiseptic soap and water",
                "Apply a dry bandage",
                "Ignore it if there's no visible blood"
            ],
            answer: 1
        },
        {
            question: "Which of the following is an example of an engineering control for bloodborne pathogens?",
            options: [
                "Wearing gloves",
                "Handwashing facilities",
                "Reporting incidents",
                "Training staff"
            ],
            answer: 1
        }
    ],
    3: [
        {
            question: "Which color plastic bags are used for infectious waste disposal?",
            options: [
                "Black",
                "Blue",
                "Yellow",
                "White"
            ],
            answer: 2
        },
        {
            question: "What type of waste includes human or animal tissues such as placenta, uteruses, organs, and body parts?",
            options: [
                "Sharps",
                "Pathology waste",
                "Microbiological waste",
                "Contaminated items"
            ],
            answer: 1
        },
        {
            question: "When should sharps disposal containers be closed?",
            options: [
                "When they are completely full",
                "When they reach 2/3 capacity",
                "At the end of each shift",
                "Only when visibly contaminated"
            ],
            answer: 1
        }
    ]
};

const badgeStatus = JSON.parse(localStorage.getItem('badgeStatus')) || { 1: false, 2: false, 3: false };

function renderQuiz(moduleId) {
    const quizContainer = document.getElementById(`quiz${moduleId}`);
    quizContainer.innerHTML = '';
    const quizData = quizzes[moduleId];

    const form = document.createElement('form');
    form.id = `quizForm${moduleId}`;

    quizData.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.innerHTML = `<p><strong>${index + 1}. ${q.question}</strong></p>`;
        q.options.forEach((option, optIndex) => {
            questionDiv.innerHTML += `
                <label>
                    <input type="radio" name="question${index}" value="${optIndex}">
                    ${option}
                </label><br>
            `;
        });
        form.appendChild(questionDiv);
    });

    const submitButton = document.createElement('button');
    submitButton.type = 'button';
    submitButton.textContent = 'Submit Quiz';
    submitButton.onclick = () => submitQuiz(moduleId);
    form.appendChild(submitButton);

    quizContainer.appendChild(form);
}

function startQuiz(moduleId) {
    const quizContainer = document.getElementById(`quiz${moduleId}`);
    quizContainer.style.display = 'block';
    renderQuiz(moduleId);
}

function submitQuiz(moduleId) {
    const quizData = quizzes[moduleId];
    const form = document.getElementById(`quizForm${moduleId}`);
    let correctAnswers = 0;

    quizData.forEach((q, index) => {
        const selectedOption = form.elements[`question${index}`].value;
        if (parseInt(selectedOption) === q.answer) {
            correctAnswers++;
        }
    });

    const score = (correctAnswers / quizData.length) * 100;

    if (score >= 80) {
        alert(`Congratulations! You scored ${score.toFixed(2)}% and earned the badge for Module ${moduleId}!`);
        badgeStatus[moduleId] = true;
        localStorage.setItem('badgeStatus', JSON.stringify(badgeStatus));
        updateBadgeDisplay();
        document.getElementById(`quiz${moduleId}`).style.display = 'none';
        document.getElementById(`badge${moduleId}`).style.display = 'block';
    } else {
        alert(`You scored ${score.toFixed(2)}%. Please review the module and try again.`);
    }
}

function updateBadgeDisplay() {
    for (let i = 1; i <= 3; i++) {
        const badgeCollectionItem = document.getElementById(`badge_collection_${i}`);
        const badgeImage = badgeCollectionItem.querySelector('img');
        if (badgeStatus[i]) {
            badgeImage.src = `badge_${i === 1 ? 'ipc' : i === 2 ? 'bbp' : 'bwm'}.png`;
            badgeImage.alt = badgeImage.alt.replace(' (Locked)', '');
            badgeCollectionItem.classList.add('unlocked');
        } else {
            badgeImage.src = `badge_${i === 1 ? 'ipc' : i === 2 ? 'bbp' : 'bwm'}_locked.png`;
            badgeImage.alt = badgeImage.alt.replace(' (Locked)', '') + ' (Locked)';
            badgeCollectionItem.classList.remove('unlocked');
        }
    }
}

document.addEventListener('DOMContentLoaded', updateBadgeDisplay);

