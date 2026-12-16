import {Loader} from "lucide-react";

const LoadingScreen = ()=>{
    return (
        <div className="flex flex-row justify-center items-center w-full h-[100vh] bg-foreground text-base-100 gap-2 text-2xl">
            <Loader className="size-7 animate-[pulse_1.5s_ease-in-out_infinite] scale-100" />
            <span>Loading ...</span>
        </div>
    )
}
export default LoadingScreen;