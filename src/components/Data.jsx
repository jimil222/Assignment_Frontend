import React from "react";
import { useFormData } from "../context/FormDataContext";

const Data = () => {
    const { formData } = useFormData();

    if (!formData.length) return null;

    return (
        <div className="max-w-5xl mx-auto mt-16 p-4">
            <div className="bg-white shadow-xl rounded-2xl overflow-hidden">

                <div className="hidden md:grid md:grid-cols-6 bg-gray-100 text-gray-700 font-semibold py-4 px-6 text-sm border-b border-purple-100">
                    <div></div>
                    <div>Name</div>
                    <div>Gender</div>
                    <div>Email</div>
                    <div>Phone</div>
                    <div>Submitted At</div>
                </div>

                {formData.map((item, index) => (
                    <div
                        key={index}
                        className="border-b border-purple-100 px-4 py-4 text-sm"
                    >
                        <div className="hidden md:grid md:grid-cols-6 items-center">
                            <div><input type="checkbox" className="w-4 h-4" /></div>
                            <div className="font-medium">
                                {`${item.firstName} ${item.lastName}`.toUpperCase()}
                            </div>

                            <div>{item.gender.toUpperCase()}</div>
                            <div className="break-all">{item.email}</div>
                            <div>{item.phone}</div>
                            <div>{new Date(item.timestamp).toLocaleString()}</div>
                        </div>

                        <div className="md:hidden bg-white shadow-sm rounded-xl p-4 border border-gray-200 mb-3">
                            <p className="font-semibold text-base">
                                {`${item.firstName} ${item.lastName}`.toUpperCase()}
                            </p>
                            <p className="text-sm text-gray-700 mt-1">
                                {item.gender.toUpperCase()} • {item.email}
                            </p>
                            <p className="text-sm text-gray-700 mt-1">
                                Phone: {item.phone}
                            </p>
                            <p className="text-xs text-gray-500 mt-2">
                                {new Date(item.timestamp).toLocaleString()}
                            </p>
                        </div>

                    </div>
                ))}

            </div>
        </div>
    );
};

export default Data;
