"use client"
import {useEffect, useState} from "react";
import * as THREE from 'three'

const LoadingScreen = () => {
    const [visible, setVisible] = useState<boolean>(true)
    const [progress, setProgress] = useState<number>(0)

    useEffect(() => {
        document.body.style.overflowY = "hidden";

        let loadingExists = false;

        const hideLoadingScreen = setTimeout(()=>{
            if (!loadingExists){
                setProgress(100)
                document.body.classList.add('loaded')
                document.body.style.overflowY = "auto";
                setVisible(false)
            }
        }, 800)

        THREE.DefaultLoadingManager.onStart = ()=>{
            loadingExists = true;
        }

        THREE.DefaultLoadingManager.onProgress = (_, loaded, total)=>{
            setProgress(Math.round((loaded / total) * 100))
        }

        THREE.DefaultLoadingManager.onLoad = ()=>{
            setTimeout(()=> {
                document.body.classList.add('loaded')
                document.body.style.overflowY = "auto";
                setVisible(false)
            }, 800)
        }

        return ()=> clearTimeout(hideLoadingScreen)

    }, []);

    if (!visible) return null;

    return (
        <div
            className={
            `
            fixed inset-0 z-[99999] bg-black
            flex flex-col items-center justify-center
            gap-4
            transition-opacity duration-200 ease-out
            ${visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
            `}
        >
            <div className="flex flex-row items-center gap-2">
                <span className="loading loading-spinner w-[40px] text-primary"></span>
                <span className="text-primary text-[30px] font-bold">{progress}%</span>
            </div>
            <span className="text-primary">Loading ...</span>
        </div>
    )
}

export default LoadingScreen;