"use client"

import { useState } from "react";
import {BookRequestButtonProps} from "../types";


export default function BookRequestButton({ book }: BookRequestButtonProps) {
    const [isRequesting, setIsRequesting] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    })

    function handleEvent(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const { name, value } = event.target;

        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    console.log({
      bookId: book.id,
      bookTitle: book.name,
      name: formData.name,
      email: formData.email,
      note: formData.message,
    });

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setIsRequesting(false);
  }


    return (
        <div className="md:w-sm text-white text-xl md:text-xl text-center flex-col bg-[#1A4131] 
                        flex border-2 border-[#1A4131] p-5 md:p-6 rounded-lg gap-2 mt-10 
                        hover:bg-transparent transition duration-300
                        hover:text-[#1A4131] hover:border-2 hover:border-[#F77429] hover:cursor-pointer">
            <button 
            className="cursor-pointer"
            type="button"
            onClick={() => setIsRequesting(true)
            
            }
            >
                Request this book
            </button>

            {isRequesting && (
               <div className="bg-[#fafafa] fixed inset-0 z-50 flex  items-center justify-center
                                bg-black bg-opacity-50"> 
                <div className="fixed inset-0 z-50 m-auto h-fit w-[min(92vw,28rem)] rounded-2xl 
                                border border-stone-200 bg-white p-6 shadow-xl backdrop:bg-stone-900/50 
                                backdrop:backdrop-blur-sm">
                  <div className="relative mb-5 text-center">
                        <button
                            type="button"
                            onClick={() => setIsRequesting(false)}
                            aria-label="Close request form"
                            className="absolute right-0 top-0 rounded-full p-2 text-xl 
                            leading-none text-stone-500 transition-colors hover:bg-stone-100 
                            hover:text-[#F77429] cursor-pointer"
                        >
                            ✕
                        </button>

                        <div className="px-10">
                            <h2 className="mb-2 text:lg md:text-xl font-semibold text-[#F77429]">
                            You are requesting:
                            </h2>

                            <p className="mb-1 break-words text-base font-bold text-stone-900 sm:text-lg">
                            {book.name}
                            </p>

                            <p className="text-sm text-stone-600 sm:text-base">
                            by {book.author}
                            </p>
                        </div>
                    </div>
               
                <form 
                    onSubmit={handleSubmit}
                    className="flex flex-col text-left gap-4">
                    <div>
                        <label 
                            htmlFor="name"
                            className="mb-1.5 block text-sm font-medium text-stone-800 cursor-pointer">
                                Name:
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleEvent}
                            className="w-full rounded-lg border border-stone-300 bg-white px-3 
                            py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors 
                            focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/30"
                            required
                        />
                    </div>
                    <div>
                        <label 
                            htmlFor="email" 
                            className="mb-1.5 block text-sm font-medium text-stone-800 cursor-pointer">
                                Email:
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleEvent}
                            className="w-full rounded-lg border border-stone-300 bg-white 
                            px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 
                            transition-colors focus:border-amber-600 focus:outline-none 
                            focus:ring-2 focus:ring-amber-600/30"
                            required
                        />
                        </div>
                    <div>
                        <label 
                            htmlFor="message" 
                            className="mb-1.5 block text-sm font-medium text-stone-800 cursor-pointer">
                                Message:
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleEvent}
                            className="w-full resize-y rounded-lg border border-stone-300 bg-white 
                            px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 
                            transition-colors focus:border-amber-600 focus:outline-none 
                            focus:ring-2 focus:ring-amber-600/30"
                        />
                    </div>
                    <div className="flex flex-col items-center">
                        <button 
                            type="submit"
                            className="w-40 bg-[#fafafa] cursor-pointer inline-block border border-black-400 
                            rounded-lg py-4 text-sm text-gray-800 hover:bg-[#F77429] 
                            hover:border-[#F77429] hover:text-white transition duration-300">
                                Send Request
                        </button>
                    </div>
                     {/* <button
                            type="button"
                            onClick={() => setIsRequesting(false)}
                            className="text-black-800 text-sm transition duration-300 hover:text-black-600 
                                        hover:underline hover:decoration-[#F77429] hover:text-[#F77429] 
                                        hover:underline-offset-4">
                                Close
                    </button> */}
                </form>
                </div>
               </div> 
            )

            }



            {/* {isRequesting && (
                <div className="bg-[#fafafa] fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-left ">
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
            )} */}
        </div>
    )
}


