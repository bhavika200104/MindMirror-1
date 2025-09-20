import React from 'react';

const Resources: React.FC = () => {
    return (
        <div className="p-4">
            <h2 className="text-2xl font-semibold mb-4">Mental Health Resources</h2>
            <ul className="list-disc pl-5">
                <li>
                    <a href="https://www.nami.org" className="text-blue-500 hover:underline">
                        National Alliance on Mental Illness (NAMI)
                    </a>
                </li>
                <li>
                    <a href="https://www.mentalhealth.gov" className="text-blue-500 hover:underline">
                        MentalHealth.gov
                    </a>
                </li>
                <li>
                    <a href="https://www.suicidepreventionlifeline.org" className="text-blue-500 hover:underline">
                        National Suicide Prevention Lifeline
                    </a>
                </li>
                <li>
                    <a href="https://www.betterhelp.com" className="text-blue-500 hover:underline">
                        BetterHelp
                    </a>
                </li>
                <li>
                    <a href="https://www.talkspace.com" className="text-blue-500 hover:underline">
                        Talkspace
                    </a>
                </li>
            </ul>
        </div>
    );
};

export default Resources;