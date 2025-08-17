
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import api from '../../api/axios';
import { loadUser } from '../../features/auth/authSlice';
import { UploadCloud } from 'lucide-react';
import axios from 'axios';

const ResumeUpload = ({ currentResumeUrl, score }) => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [displayUrl, setDisplayUrl] = useState(currentResumeUrl);
    const dispatch = useDispatch();
    const MINIMUM_SCORE_TO_UPLOAD = 60;

    useEffect(() => {
        setDisplayUrl(currentResumeUrl);
    }, [currentResumeUrl]);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === "application/pdf") setFile(selectedFile);
        else { toast.error('Please select a PDF file.'); setFile(null); }
    };

    const handleUpload = async () => {
        if (!file) { toast.error('Please select a file first.'); return; }
        setUploading(true);
        try {
            const formDataForAnalysis = new FormData();
            formDataForAnalysis.append('resume', file);
            const analysisResponse = await api.post('/api/applications/upload-resume', formDataForAnalysis);
            const analysisScore = analysisResponse.data.score;
            toast.info(`Resume analysis complete. Score: ${analysisScore}`);

            if (analysisScore < MINIMUM_SCORE_TO_UPLOAD) {
                toast.error(`Score is below ${MINIMUM_SCORE_TO_UPLOAD}. Please improve and re-upload.`);
                throw new Error('Upload cancelled due to low score.');
            }

            const formDataForCloudinary = new FormData();
            formDataForCloudinary.append('file', file);
            formDataForCloudinary.append('upload_preset', process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET);
            formDataForCloudinary.append('api_key', process.env.REACT_APP_CLOUDINARY_API_KEY);
            formDataForCloudinary.append('folder', 'newresumes');

            const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_CLOUD_NAME}/raw/upload`;
            const cloudinaryResponse = await axios.post(cloudinaryUrl, formDataForCloudinary);
            const uploadedUrl = cloudinaryResponse.data.secure_url;

            await api.post('/api/applications/save-resume-url', { url: uploadedUrl });
            toast.success('Resume uploaded and saved successfully!');
            setDisplayUrl(uploadedUrl);
            dispatch(loadUser());
        } catch (error) {
            if (error.message !== 'Upload cancelled due to low score.') {
                 toast.error(error.response?.data?.message || 'An error occurred.');
            }
        } finally {
            setUploading(false);
            setFile(null);
            if(document.getElementById('resume-input')) document.getElementById('resume-input').value = null;
        }
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-sm mt-6 border">
            <h3 className="text-lg font-semibold mb-4">Manage Your Resume</h3>
            {displayUrl && (
                <div className="mb-4 p-3 bg-gray-50 rounded-md text-sm">
                    <p>Current Resume: <a href={displayUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">View Uploaded Resume</a></p>
                    <p>AI Score: <span className="font-bold text-lg">{score || 'N/A'}</span> / 100</p>
                </div>
            )}
            <div className="flex items-center space-x-4">
                <label className="w-full flex items-center px-4 py-2 bg-white text-blue-600 rounded-md border cursor-pointer hover:bg-blue-50">
                    <UploadCloud className="w-5 h-5 mr-2" />
                    <span className="truncate">{file ? file.name : 'Select a new PDF'}</span>
                    <input id="resume-input" type='file' accept=".pdf" className="hidden" onChange={handleFileChange} />
                </label>
                <button onClick={handleUpload} disabled={!file || uploading} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md disabled:bg-gray-400">
                    {uploading ? 'Uploading...' : 'Upload'}
                </button>
            </div>
        </div>
    );
};
export default ResumeUpload;


 