import React from 'react';

// Define the steps
const steps: string[] = ['CHECKOUT', 'UPGRADE', 'SUMMARY'];

// Define the props type
type ProgressBarProps = {
    currentStep: number;
    barWidth: string;
};

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, barWidth }) => {
    return (
        <div className="flex justify-between w-full max-w-2xl relative gap-2">
            {steps.map((step, index) => {
                const stepNumber = index + 1;
                const isCompleted = stepNumber < currentStep;
                const isActive = stepNumber === currentStep;

                return (
                    <div
                        key={step}
                        className={`
                            relative flex flex-col items-center flex-1
                            last:after:hidden 
                            after:content-[''] after:absolute after:w-full after:h-1.5 
                            after:bottom-[9px]
                            after:left-1/2 
                            after:z-0
                            ${isCompleted ? 'after:bg-black' : 'after:bg-gray-300'}
                            ${barWidth}
                        `}
                    >
                        <div className="font-bold text-sm md:text-lg text-black uppercase mb-2">
                            {step}
                        </div>
                        <div
                            className={`
                                w-6 h-6 rounded-full z-10
                                ${isCompleted || isActive ? 'bg-black' : 'bg-gray-300'}
                            `}
                        ></div>
                    </div>
                );
            })}
        </div>
    );
};

export default ProgressBar;