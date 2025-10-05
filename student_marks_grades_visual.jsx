import React, { useState } from 'react';

export default function StudentGrades() {
  const [studentName, setStudentName] = useState('');
  const [subjects, setSubjects] = useState([
    { name: 'Math', marks: '' },
    { name: 'Science', marks: '' },
    { name: 'English', marks: '' },
    { name: 'History', marks: '' },
    { name: 'Computer', marks: '' },
  ]);

  const handleMarksChange = (index, value) => {
    const copy = [...subjects];
    // allow only numbers and empty string
    copy[index].marks = value === '' ? '' : value.replace(/[^0-9]/g, '');
    setSubjects(copy);
  };

  const addSubject = () => setSubjects([...subjects, { name: `Subject ${subjects.length + 1}`, marks: '' }]);
  const removeSubject = (i) => setSubjects(subjects.filter((_, idx) => idx !== i));

  const numericMarks = subjects.map(s => (s.marks === '' ? 0 : Number(s.marks)));
  const total = numericMarks.reduce((a, b) => a + b, 0);
  const maxPerSubject = 100;
  const possibleTotal = subjects.length * maxPerSubject;
  const percentage = possibleTotal === 0 ? 0 : (total / possibleTotal) * 100;

  const getGrade = (pct) => {
    if (pct >= 90) return 'A+';
    if (pct >= 80) return 'A';
    if (pct >= 70) return 'B';
    if (pct >= 60) return 'C';
    if (pct >= 50) return 'D';
    return 'F';
  };

  const grade = getGrade(percentage);

  const gradeColor = (g) => {
    switch (g) {
      case 'A+': return 'bg-green-600';
      case 'A': return 'bg-green-500';
      case 'B': return 'bg-yellow-500';
      case 'C': return 'bg-orange-400';
      case 'D': return 'bg-red-400';
      default: return 'bg-red-600';
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Student Marks & Grades (Visual)</h1>

      <div className="p-4 bg-white/60 rounded-2xl shadow-sm">
        <label className="block mb-2 font-medium">Student Name</label>
        <input
          className="w-full p-2 rounded-md border"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="Enter student's name"
        />
      </div>

      <div className="p-4 bg-white/60 rounded-2xl shadow-sm">
        <h2 className="font-semibold mb-3">Subjects & Marks</h2>
        <div className="space-y-3">
          {subjects.map((s, i) => (
            <div key={i} className="flex gap-3 items-center">
              <input
                className="w-36 p-2 rounded-md border"
                value={s.name}
                onChange={(e) => {
                  const copy = [...subjects];
                  copy[i].name = e.target.value;
                  setSubjects(copy);
                }}
              />

              <input
                className="w-28 p-2 rounded-md border"
                value={s.marks}
                onChange={(e) => handleMarksChange(i, e.target.value)}
                placeholder="Marks (0-100)"
                maxLength={3}
              />

              <button
                className="px-3 py-1 rounded-md bg-red-500 text-white"
                onClick={() => removeSubject(i)}
                disabled={subjects.length <= 1}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={addSubject} className="px-4 py-2 rounded-md bg-blue-600 text-white">Add Subject</button>
          <button onClick={() => { setSubjects([{ name: 'Math', marks: '' }]); }} className="px-4 py-2 rounded-md bg-gray-200">Reset to 1 subject</button>
        </div>
      </div>

      <div className="p-4 bg-white/60 rounded-2xl shadow-sm">
        <h2 className="font-semibold mb-2">Result</h2>
        <div className="mb-2">Student: <span className="font-medium">{studentName || '—'}</span></div>
        <div className="mb-2">Total Marks: <span className="font-medium">{total} / {possibleTotal}</span></div>
        <div className="mb-2">Percentage: <span className="font-medium">{percentage.toFixed(2)}%</span></div>

        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className={`h-4 rounded-full ${gradeColor(grade)}`}
            style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
          />
        </div>

        <div className="mt-3 inline-flex items-center gap-3">
          <span className={`px-3 py-1 rounded-full text-white ${gradeColor(grade)} font-semibold`}>{grade}</span>
          <span className="text-sm text-gray-600">{grade === 'F' ? 'Failed' : 'Grade'}</span>
        </div>
      </div>

      <div className="p-4 bg-white/60 rounded-2xl shadow-sm">
        <h2 className="font-semibold mb-2">Marks Summary</h2>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Subject</th>
              <th className="py-2">Marks</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((s, i) => (
              <tr key={i} className="border-b">
                <td className="py-2">{s.name}</td>
                <td className="py-2">{s.marks === '' ? '0' : s.marks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
