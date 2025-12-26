import React from 'react'
import { TagInput } from '../../components/ui/TagInput'
import { Card } from '../../components/ui/Card'

export const SkillsForm = ({ data, updateData }) => {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Skills & Expertise</h2>
                <p className="text-gray-500">List your top skills to stand out (Technical, Soft Skills, Tools).</p>
            </div>

            <Card className="p-6">
                <TagInput
                    label="Add Skills"
                    value={data || []}
                    onChange={(newTags) => updateData(newTags)}
                    placeholder="Type a skill and press Enter (e.g. React, Agile, Leadership)..."
                    maxTags={25}
                />

                <div className="mt-4 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 text-sm text-indigo-700">
                    <p className="font-semibold mb-1">Tip:</p>
                    <p>ATS systems often scan for specific keywords. Make sure to include relevant skills from the job description you're applying for!</p>
                </div>
            </Card>
        </div>
    )
}
