import React, {ReactNode} from "react";
import { RxCross2 } from "react-icons/rx";

const Modal = (
    {
        children,
        modalId,
        className,
        bodyClassName,
        bottomContent,
    }:{
        children: ReactNode;
        modalId: string;
        className?: string;
        bodyClassName?: string;
        bottomContent?:ReactNode;
    }
)=>{
    return(
        <dialog id={modalId} className={`modal ${className}`}>
            <div className="modal-box p-8 max-h-[80%] flex flex-col overflow-hidden " tabIndex={0} data-lenis-prevent>
                <form method="dialog" className="w-full flex flex-row justify-end pb-4 ">
                    <button className="btn btn-sm btn-circle "><RxCross2 size={20}/></button>
                </form>
                <div className={` ${bodyClassName} overflow-y-auto`}>
                    {children}
                </div>
                {bottomContent}
            </div>

            <form method="dialog" className="modal-backdrop overscroll-none">
                <button>close</button>
            </form>
        </dialog>
    )
}

export default Modal;