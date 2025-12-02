import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { FiX } from "react-icons/fi";

export default function Modal({ isOpen, onClose, title, children, maxWidth = "max-w-md" }) {
    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onClose}>

                {/* Overlay */}
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/30" />
                </Transition.Child>

                {/* Modal Box Center */}
                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">

                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >

                            {/* Modal Panel */}
                            <Dialog.Panel
                                className={`relative w-full ${maxWidth} transform overflow-hidden rounded-2xl 
                bg-[var(--bg-primary)] text-[var(--text-primary)]
                p-6 text-left align-middle shadow-xl transition-all border border-gray-200 dark:border-gray-700`}
                            >

                                {/* Title */}
                                {title && (
                                    <Dialog.Title
                                        as="h3"
                                        className="text-lg font-semibold leading-6 mb-3"
                                    >
                                        {title}
                                    </Dialog.Title>
                                )}

                                <span
                                    onClick={onClose}
                                    className="cursor-pointer absolute top-4 right-4 text-gray-500 hover:text-[var(--primary)] transition"
                                >
                                    <FiX className="text-2xl" />
                                </span>

                                {/* CONTENT */}
                                <div>{children}</div>

                            </Dialog.Panel>
                        </Transition.Child>

                    </div>
                </div>

            </Dialog>
        </Transition>
    );
}
