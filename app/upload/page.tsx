"use client"
import React from 'react'
import { CldUploadWidget } from "next-cloudinary"

const UploadPage = () => {
    return (
        <div>

            <CldUploadWidget uploadPreset="gdbybt2f">
                {({ open }) => {
                    return (
                        <button className='btn btn-primary' onClick={() => open()}>
                            Upload an Image
                        </button>
                    );
                }}
            </CldUploadWidget>
        </div>
    )
}

export default UploadPage