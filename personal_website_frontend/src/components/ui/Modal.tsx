import React, {ReactNode} from "react";
import { RxCross2 } from "react-icons/rx";

const Modal = (
    {
        children,
        modalId,
        className,
    }:{
        children: ReactNode;
        modalId: string;
        className?: string;
    }
)=>{
    return(
        <dialog id={modalId} className="modal">
            <div className="modal-box">
                <form method="dialog" className="p-4">
                    <button className="btn btn-sm btn-circle absolute right-2 top-2"><RxCross2 size={20}/></button>
                </form>
                <div className={className}>
                    {children}
                </div>
            </div>

            <form method="dialog" className="modal-backdrop">
                <button>close</button>
            </form>
        </dialog>
    )
}

export default Modal;