import { useState } from "react";
import { UploadCloud, FileText, CheckCircle2 } from "lucide-react";

export default function ResumeUpload() {
  const [file, setFile] = useState(null);
  const onChange = (e) => { if (e.target.files?.[0]) setFile(e.target.files[0]); };
  return (
    <label className="upload-zone">
      <input type="file" accept=".pdf,.doc,.docx" hidden onChange={onChange} />
      <div className="icon">{file ? <CheckCircle2 /> : <UploadCloud />}</div>
      {file ? (
        <>
          <h4>{file.name}</h4>
          <p><FileText size={12} style={{verticalAlign:"middle"}} /> {(file.size/1024).toFixed(1)} KB uploaded</p>
        </>
      ) : (
        <>
          <h4>Upload your resume</h4>
          <p>Drag & drop or click to browse · PDF, DOC, DOCX up to 5MB</p>
        </>
      )}
    </label>
  );
}
