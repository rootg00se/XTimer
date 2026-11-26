import React from "react";
import logo from "../../public/logo.png";
import cube from "../../public/cube.png";

const App: React.FC = () => {
    return (
        <div className="flex">
            <div className="border-r w-full max-w-70 h-screen">
                <div className="flex items-center gap-3 border-b py-3 px-5">
                    <img className="w-7" src={logo} alt="" />
                    <p className="text-xl font-semibold">XTimer</p>
                </div>
                <div className="py-3 px-5 flex justify-between text-right">
                    <div className="flex flex-col gap-1 text-xs text-left">
                        <p>⠀</p>
                        <p className="text-muted-foreground">Сингл</p>
                        <p>AO3</p>
                        <p>AO5</p>
                        <p>A12</p>
                    </div>
                    <div className="flex flex-col gap-1 text-xs">
                        <p className="text-muted-foreground">Текущее</p>
                        <p>10.54</p>
                        <p>10.32</p>
                        <p>4.85</p>
                        <p>10.32</p>
                    </div>
                    <div className="flex flex-col gap-1 text-xs">
                        <p className="text-muted-foreground">Лучшее</p>
                        <p>10.54</p>
                        <p>10.32</p>
                        <p>4.85</p>
                        <p>10.32</p>
                    </div>
                </div>
            </div>
            <div className="w-full h-screen flex flex-col relative items-center justify-center p-8">
                <div className="text-center text-4xl font-medium absolute top-0 p-6 w-full">
                    F2 L' D' L F2 D L B2 F' D' U L F2 D U F2 L' B F2 D
                </div>
                <div>
                    <div className="text-center text-[300px] font-chakra">0.00</div>
                    <p className="text-center">Press space to start</p>
                </div>
                <div className="absolute bottom-5 right-5">
                    <img className="w-80" src={cube} alt="" />
                </div>
            </div>
        </div>
    );
};

export default App;
