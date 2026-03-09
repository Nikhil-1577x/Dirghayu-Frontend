import { useState } from 'react';
import { Upload, FileText, CheckCircle2, Loader2, Sparkles, Activity } from 'lucide-react';

export default function Reports() {
    const [pipelineState, setPipelineState] = useState<'idle' | 'uploading' | 'processing' | 'done'>('idle');

    const handleUploadClick = () => {
        if (pipelineState !== 'idle') return;
        setPipelineState('uploading');
        setTimeout(() => {
            setPipelineState('processing');
            setTimeout(() => setPipelineState('done'), 2500);
        }, 1500);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingBottom: 48 }}>
            {/* Header */}
            <div className="page-header">
                <h1>Report Analysis</h1>
                <p>Upload lab reports for automatic biometric extraction and AI-powered insights</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 24 }}>
                {/* Upload Area */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Upload Document</h3>
                    <div
                        onClick={handleUploadClick}
                        style={{
                            flex: 1,
                            border: '2px dashed var(--border-strong)',
                            borderRadius: 12,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: 40,
                            gap: 16,
                            background: 'rgba(20, 184, 166, 0.03)',
                            cursor: pipelineState === 'idle' ? 'pointer' : 'default',
                            transition: 'all 0.2s ease',
                        }}
                    >
                        {pipelineState === 'idle' ? (
                            <>
                                <div style={{ width: 72, height: 72, background: 'var(--accent-muted)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--accent-border)' }}>
                                    <Upload size={32} color="var(--accent-primary)" strokeWidth={2} />
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>Click to upload lab report</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>PDF, PNG, or JPG (max 10MB)</div>
                                </div>
                            </>
                        ) : pipelineState === 'uploading' ? (
                            <>
                                <div style={{ width: 64, height: 64, background: 'var(--blue-muted)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Loader2 size={28} color="var(--blue-primary)" style={{ animation: 'spin 1.5s linear infinite' }} />
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>Uploading document...</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>blood_panel_mar2026.pdf</div>
                                </div>
                            </>
                        ) : pipelineState === 'processing' ? (
                            <>
                                <div style={{ width: 64, height: 64, background: 'var(--amber-muted)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Sparkles size={28} color="var(--amber-primary)" style={{ animation: 'pulse 1.5s ease-in-out infinite' }} />
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--amber-primary)', marginBottom: 4 }}>Analyzing via AI Vision...</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Running OCR & parsing biomarkers</div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div style={{ width: 64, height: 64, background: 'var(--green-muted)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <CheckCircle2 size={28} color="var(--green-primary)" />
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--green-primary)', marginBottom: 4 }}>Analysis Complete</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Data successfully extracted</div>
                                    <button onClick={(e) => { e.stopPropagation(); setPipelineState('idle'); }} className="btn btn-ghost" style={{ marginTop: 16 }}>Upload Another</button>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Results Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24, opacity: pipelineState === 'done' ? 1 : 0.3, pointerEvents: pipelineState === 'done' ? 'auto' : 'none', transition: 'opacity 0.5s ease' }}>
                    <div className="card" style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                            <Activity size={18} color="var(--blue-primary)" />
                            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Extracted Biomarkers</h3>
                        </div>
                        {pipelineState === 'done' && (
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, animation: 'fadeInUp 0.5s ease' }}>
                                {[
                                    { label: 'Hemoglobin', value: '14.2', unit: 'g/dL', status: 'normal' },
                                    { label: 'Glucose (Fasting)', value: '108', unit: 'mg/dL', status: 'elevated' },
                                    { label: 'Cholesterol (Total)', value: '190', unit: 'mg/dL', status: 'normal' },
                                    { label: 'Triglycerides', value: '165', unit: 'mg/dL', status: 'elevated' },
                                ].map((item, i) => (
                                    <div key={i} style={{ padding: 16, background: 'var(--bg-secondary)', borderRadius: 10, border: '1px solid var(--border)' }}>
                                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>{item.label}</div>
                                        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                                            <span style={{ fontSize: 24, fontWeight: 800, color: item.status === 'normal' ? 'var(--text-primary)' : 'var(--amber-primary)' }}>{item.value}</span>
                                            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.unit}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                            <FileText size={18} color="#8b5cf6" />
                            <h3 style={{ fontSize: 16, fontWeight: 700 }}>AI Narrative Summary</h3>
                        </div>
                        {pipelineState === 'done' && (
                            <div style={{ padding: 16, background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 10, animation: 'slideInRight 0.5s ease 0.2s backwards' }}>
                                <p style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.6 }}>
                                    "The patient's lipid panel indicates borderline elevated triglycerides and fasting glucose levels. Hemoglobin and total cholesterol remain within normal limits. Continued adherence to the prescribed Metformin regimen and dietary management is advised."
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
