"use client"

import { useState } from "react";
import {BookRequestButtonProps} from "../types";


export default function BookRequestButton({ book }: BookRequestButtonProps) {
    const [isRequesting, setIsRequesting] = useState(false);

    return (
        <div className="text-white text-xl md:text-xl text-center flex-col bg-[#1A4131] md:w-sm flex border-2 border-[#1A4131] p-5 md:p-6 rounded-lg gap-2 mt-10 
                        hover:bg-transparent transition duration-300
                        hover:text-[#1A4131] hover:border-2 hover:border-[#F77429]">
            <button 
            type="button"
            onClick={() => setIsRequesting(true)}
            >
                Request this book
            </button>

            {isRequesting && (
                <div className="bg-[#fafafa] fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-left">
                        <h2 className="text-lg font-semibold mb-4 text-[#F77429]">You are requesting:</h2>
                        <p className="mb-1 text-lg"><strong>{book.name}</strong></p>
                        <p className="mb-4 text-base">by {book.author}</p>
                        <button
                            type="button"
                            onClick={() => setIsRequesting(false)}
                            className="text-black-800 text-sm transition duration-300 hover:text-black-600 
                                        hover:underline hover:decoration-[#F77429] hover:text-[#F77429] 
                                        hover:underline-offset-4">
                                Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}


