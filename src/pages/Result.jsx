import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Download, Share2, Printer, ChevronLeft } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

export const Result = () => {
    const location = useLocation()
    const [downloadUrl] = useState(location.state?.pdfUrl || null)

    return (
        <div className="container mx-auto px-4 py-12 flex flex-col items-center gap-8">
            <div className="text-center space-y-2">
                <h1 className="text-4xl font-bold text-gray-900">Your Resume is Ready!</h1>
                <p className="text-gray-500">Success! Your professional resume has been generated.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl">
                {/* Preview Card */}
                <div className="flex-1 flex justify-center bg-gray-100 rounded-2xl p-6 shadow-inner border border-gray-200 min-h-[600px]">
                    {downloadUrl ? (
                        <iframe
                            src={downloadUrl}
                            className="w-full h-full rounded-lg shadow-xl"
                            title="Resume Preview"
                        />
                    ) : (
                        <div className="w-[210mm] h-[297mm] bg-white shadow-xl flex items-center justify-center text-gray-400">
                            No Preview Available
                        </div>
                    )}
                </div>

                {/* Action Panel */}
                <div className="md:w-96 space-y-6">
                    <Card className="p-6 space-y-4">
                        <div className="space-y-2">
                            <h3 className="font-semibold text-gray-900">Download Options</h3>
                            <p className="text-xs text-gray-500">Pick your preferred format.</p>
                        </div>

                        {downloadUrl && (
                            <a href={downloadUrl} download="resume.pdf" className="w-full">
                                <Button className="w-full justify-between" size="lg">
                                    Download PDF <Download size={20} />
                                </Button>
                            </a>
                        )}

                        {!downloadUrl && (
                            <Button className="w-full justify-between" size="lg" disabled>
                                Generating PDF... <Download size={20} />
                            </Button>
                        )}

                        <Button variant="outline" className="w-full justify-between" onClick={() => window.print()}>
                            Print Resume <Printer size={20} />
                        </Button>
                    </Card>

                    <Card className="p-6">
                        <h3 className="font-semibold text-gray-900 mb-4">What's Next?</h3>
                        <div className="space-y-3">
                            <Button variant="secondary" className="w-full justify-start text-sm">
                                <Share2 size={16} className="mr-2" /> Share via Email
                            </Button>
                            <Link to="/create">
                                <Button variant="ghost" className="w-full justify-start text-sm">
                                    <ChevronLeft size={16} className="mr-2" /> Edit Resume
                                </Button>
                            </Link>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}
