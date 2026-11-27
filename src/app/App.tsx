import React from "react";
import logo from "../../public/logo.png";
import cube from "../../public/cube.png";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/shared/components";

const items = [
    { label: "Select a fruit", value: null },
    { label: "Apple", value: "apple" },
    { label: "Banana", value: "banana" },
    { label: "Blueberry", value: "blueberry" },
    { label: "Grapes", value: "grapes" },
    { label: "Pineapple", value: "pineapple" },
];

const App: React.FC = () => {
    return (
        <div className="flex">
            <div className="border-r w-full max-w-70 h-screen flex flex-col">
                <div className="flex items-center gap-3 border-b py-3 px-5">
                    <img className="w-7" src={logo} alt="" />
                    <p className="text-xl font-semibold">XTimer</p>
                </div>
                <div className="w-full p-3">
                    <Select items={items}>
                        <SelectTrigger className="w-full">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Fruits</SelectLabel>
                                {items.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
                <div className="py-3 mb-2 px-5 flex justify-between text-right">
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
                <div className="flex flex-col flex-1 min-h-0">
                    <div className="flex shrink-0 px-5 border py-1 text-xs text-right">
                        <div className="w-10 text-left">№</div>
                        <div className="w-20">Time</div>
                        <div className="w-20">AO5</div>
                        <div className="w-20">AO12</div>
                    </div>

                    <div className="flex-1 min-h-0 overflow-y-auto">
                        {Array.from({ length: 25 }).map((_, index) => (
                            <div key={index} className="flex px-5 py-2 text-xs text-right">
                                <div className="w-10 text-left">{index + 1}</div>
                                <div className="w-20">10.45</div>
                                <div className="w-20">12.13</div>
                                <div className="w-20">25.12</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mt-auto flex p-5 py-3 justify-between items-center border-t">
                    <p className="text-xs">Made by DeG00se</p>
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
