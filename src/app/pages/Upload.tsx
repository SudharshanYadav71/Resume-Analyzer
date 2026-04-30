import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from '../components/Layout';
import { Upload as UploadIcon, FileText, X, AlertCircle, CheckCircle2, Download, Eye, Briefcase, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { Button } from '../components/Button';
import { useResume } from '../contexts/ResumeContext';

export function Upload() {
  const navigate = useNavigate();
  const { uploadProgress, uploadResume, cancelUpload, resumeHistory, fetchHistory, selectResume, downloadReport } = useResume();
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [showJD, setShowJD] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { fetchHistory(); }, []);

  // Redirect to dashboard once upload+analysis is done
  useEffect(() => {
    if (uploadProgress?.phase === 'done') {
      const timer = setTimeout(() => navigate('/dashboard'), 1200);
      return () => clearTimeout(timer);
    }
  }, [uploadProgress?.phase, navigate]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) validateAndSetFile(e.dataTransfer.files[0]);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) validateAndSetFile(e.target.files[0]);
  };

  const validateAndSetFile = (file: File) => {
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    const allowed = allowedTypes.includes(file.type) || file.name.match(/\.(pdf|docx|txt)$/i);
    if (!allowed) { alert('Please upload a PDF, DOCX, or TXT file.'); return; }
    if (file.size > 10 * 1024 * 1024) { alert('File size must be under 10MB.'); return; }
    setSelectedFile(file);
  };

  const handleUpload = () => {
    if (!selectedFile) return;
    uploadResume(selectedFile, jobDescription);
  };

  const handleCancel = () => {
    cancelUpload();
    setSelectedFile(null);
    setJobDescription('');
    setShowJD(false);
  };

  const phaseLabel = {
    uploading: 'Uploading your resume...',
    analyzing: 'AI is analyzing your resume...',
    done: 'Analysis complete! Redirecting...',
    error: 'Upload failed',
  };

  const phaseColor = {
    uploading: 'text-primary',
    analyzing: 'text-yellow-400',
    done: 'text-green-400',
    error: 'text-destructive',
  };

  return (
    <Layout title="Upload Resume">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Upload Area */}
        {!uploadProgress ? (
          <div className="space-y-4">
            {/* Drop Zone */}
            {!selectedFile ? (
              <div
                className={`border-2 border-dashed rounded-xl p-16 text-center transition-all cursor-pointer ${
                  dragActive
                    ? 'border-primary bg-primary/10 scale-[1.01]'
                    : 'border-border hover:border-primary/60 hover:bg-primary/5'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 ring-4 ring-primary/20">
                  <UploadIcon className="w-10 h-10 text-primary" />
                </div>
                <h2 className="mb-2">Upload your resume</h2>
                <p className="text-muted-foreground mb-6">
                  Drag and drop your resume here, or click anywhere to browse
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  id="file-upload"
                  className="hidden"
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileInput}
                />
                <span className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-medium">
                  Browse Files
                </span>
                <p className="text-sm text-muted-foreground mt-6">
                  Supported formats: PDF, DOCX, TXT &nbsp;•&nbsp; Max 10 MB
                </p>
              </div>
            ) : (
              /* File Selected — show confirm + JD panel */
              <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6 space-y-4">
                {/* File row */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{selectedFile.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB &nbsp;•&nbsp;
                      {selectedFile.name.split('.').pop()?.toUpperCase()}
                    </p>
                  </div>
                  <button
                    onClick={() => { setSelectedFile(null); setJobDescription(''); setShowJD(false); }}
                    className="p-2 hover:bg-accent rounded-lg transition-colors"
                    title="Remove file"
                  >
                    <X className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>

                {/* Optional JD Accordion */}
                <div className="border border-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setShowJD(v => !v)}
                    className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-accent transition-colors text-sm font-medium"
                  >
                    <span className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary" />
                      Add Job Description <span className="text-muted-foreground font-normal">(optional — enables targeted ATS analysis)</span>
                    </span>
                    {showJD ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {showJD && (
                    <div className="p-4 space-y-2">
                      <p className="text-xs text-muted-foreground">
                        Paste the job description to get <strong>role-specific</strong> keyword matching, missing skills, and targeted recommendations.
                      </p>
                      <textarea
                        id="jd-input"
                        value={jobDescription}
                        onChange={e => setJobDescription(e.target.value)}
                        placeholder="Paste the full job description here..."
                        className="w-full h-48 px-3 py-2.5 text-sm bg-background border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                      />
                      {jobDescription && (
                        <p className="text-xs text-green-400 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          AI will detect the role from this JD and analyze accordingly
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-1">
                  <Button variant="primary" onClick={handleUpload} className="flex-1 justify-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    {jobDescription ? 'Analyze Against JD' : 'Analyze Resume'}
                  </Button>
                  <Button variant="secondary" onClick={() => { setSelectedFile(null); setJobDescription(''); setShowJD(false); }}>
                    Change File
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Upload progress card */
          <div className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-8">
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                uploadProgress.phase === 'error' ? 'bg-destructive/10' :
                uploadProgress.phase === 'done'  ? 'bg-green-500/10' : 'bg-primary/10'
              }`}>
                {uploadProgress.phase === 'error'
                  ? <AlertCircle className="w-6 h-6 text-destructive" />
                  : uploadProgress.phase === 'done'
                  ? <CheckCircle2 className="w-6 h-6 text-green-400" />
                  : <FileText className="w-6 h-6 text-primary animate-pulse" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium">{uploadProgress.fileName}</p>
                    <p className="text-sm text-muted-foreground">{uploadProgress.fileSize}</p>
                  </div>
                  {uploadProgress.phase !== 'done' && (
                    <button
                      onClick={handleCancel}
                      className="ml-4 p-1 hover:bg-accent rounded transition-colors"
                      aria-label="Cancel upload"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2 text-sm">
                    <span className={phaseColor[uploadProgress.phase]}>
                      {uploadProgress.phase === 'error'
                        ? uploadProgress.error || 'Upload failed'
                        : phaseLabel[uploadProgress.phase]}
                    </span>
                    {uploadProgress.phase !== 'error' && (
                      <span>{uploadProgress.percent}%</span>
                    )}
                  </div>
                  {uploadProgress.phase !== 'error' && (
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          uploadProgress.phase === 'done' ? 'bg-green-500' :
                          uploadProgress.phase === 'analyzing' ? 'bg-yellow-400 animate-pulse' : 'bg-primary'
                        }`}
                        style={{ width: `${uploadProgress.percent}%` }}
                      />
                    </div>
                  )}
                </div>

                {uploadProgress.phase === 'error' && (
                  <Button variant="primary" onClick={handleCancel} className="mt-4">
                    Try Again
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Recent Uploads */}
        <div className="space-y-4">
          <h3>Recent Uploads</h3>
          {resumeHistory.length === 0 ? (
            <div className="bg-card border border-border rounded-xl p-8 text-center text-muted-foreground">
              <FileText className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p>No uploads yet. Upload your first resume above!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {resumeHistory.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="bg-card border border-border rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-4 flex items-center justify-between hover:border-primary/50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{item.fileName}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(item.uploadDate).toLocaleDateString('en-US', {
                          month: 'short', day: 'numeric', year: 'numeric',
                          hour: '2-digit', minute: '2-digit'
                        })}
                        {item.analysis?.detectedRole && (
                          <> &nbsp;·&nbsp; <span className="text-primary">{item.analysis.detectedRole}</span></>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right mr-2">
                      <p className={`text-lg font-bold ${
                        item.atsScore >= 80 ? 'text-green-400' :
                        item.atsScore >= 60 ? 'text-yellow-400' : 'text-destructive'
                      }`}>{item.atsScore}%</p>
                      <p className="text-xs text-muted-foreground">ATS Score</p>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => { selectResume(item); navigate('/dashboard'); }}
                        className="p-2 hover:bg-accent rounded-lg transition-colors"
                        title="View analysis"
                      >
                        <Eye className="w-4 h-4 text-muted-foreground" />
                      </button>
                      <button
                        onClick={() => downloadReport(item)}
                        className="p-2 hover:bg-accent rounded-lg transition-colors"
                        title="Download report"
                      >
                        <Download className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
