import { useState } from 'react';
import { Briefcase, Users, CheckCircle, XCircle, Eye, Plus } from 'lucide-react';

type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  status: 'Open' | 'Closed' | 'On Hold';
  applicants: number;
  posted: string;
};

type Applicant = {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  appliedDate: string;
  status: 'New' | 'Screening' | 'Interview' | 'Offer' | 'Rejected';
  experience: string;
  resume: string;
};

const mockJobs: Job[] = [
  {
    id: 'JOB001',
    title: 'Senior Software Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    type: 'Full-time',
    status: 'Open',
    applicants: 45,
    posted: '2025-11-20',
  },
  {
    id: 'JOB002',
    title: 'Product Manager',
    department: 'Product',
    location: 'New York, NY',
    type: 'Full-time',
    status: 'Open',
    applicants: 32,
    posted: '2025-11-25',
  },
  {
    id: 'JOB003',
    title: 'Marketing Specialist',
    department: 'Marketing',
    location: 'Remote',
    type: 'Full-time',
    status: 'Open',
    applicants: 28,
    posted: '2025-12-01',
  },
];

const mockApplicants: Applicant[] = [
  {
    id: 'APP001',
    name: 'Alex Thompson',
    email: 'alex.t@email.com',
    phone: '+1 555-0101',
    position: 'Senior Software Engineer',
    appliedDate: '2025-12-05',
    status: 'Screening',
    experience: '5 years',
    resume: 'resume_alex.pdf',
  },
  {
    id: 'APP002',
    name: 'Maria Garcia',
    email: 'maria.g@email.com',
    phone: '+1 555-0102',
    position: 'Product Manager',
    appliedDate: '2025-12-04',
    status: 'Interview',
    experience: '7 years',
    resume: 'resume_maria.pdf',
  },
  {
    id: 'APP003',
    name: 'David Lee',
    email: 'david.l@email.com',
    phone: '+1 555-0103',
    position: 'Senior Software Engineer',
    appliedDate: '2025-12-06',
    status: 'New',
    experience: '4 years',
    resume: 'resume_david.pdf',
  },
  {
    id: 'APP004',
    name: 'Sophie Martin',
    email: 'sophie.m@email.com',
    phone: '+1 555-0104',
    position: 'Marketing Specialist',
    appliedDate: '2025-12-07',
    status: 'New',
    experience: '3 years',
    resume: 'resume_sophie.pdf',
  },
];

const recruitmentStats = [
  { label: 'Open Positions', value: '8', icon: Briefcase, color: 'bg-blue-500' },
  { label: 'Total Applicants', value: '105', icon: Users, color: 'bg-green-500' },
  { label: 'Interviews Scheduled', value: '15', icon: CheckCircle, color: 'bg-purple-500' },
];

export function Recruitment() {
  const [jobs] = useState<Job[]>(mockJobs);
  const [applicants, setApplicants] = useState<Applicant[]>(mockApplicants);
  const [activeTab, setActiveTab] = useState<'jobs' | 'applicants'>('jobs');
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [showJobModal, setShowJobModal] = useState(false);

  const updateApplicantStatus = (id: string, status: Applicant['status']) => {
    setApplicants(applicants.map(app => 
      app.id === id ? { ...app, status } : app
    ));
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-gray-900 mb-2">Recruitment & ATS</h2>
        <p className="text-gray-600">Manage job postings and track applicants</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {recruitmentStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-xl border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-gray-900">{stat.value}</h3>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-gray-200 mb-6">
        <div className="border-b border-gray-200">
          <div className="flex gap-4 px-6">
            <button
              onClick={() => setActiveTab('jobs')}
              className={`py-4 border-b-2 transition-colors ${
                activeTab === 'jobs'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Job Postings
            </button>
            <button
              onClick={() => setActiveTab('applicants')}
              className={`py-4 border-b-2 transition-colors ${
                activeTab === 'applicants'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Applicants
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex justify-end mb-4">
            {activeTab === 'jobs' && (
              <button 
                onClick={() => setShowJobModal(true)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Post New Job
              </button>
            )}
          </div>

          {/* Jobs Table */}
          {activeTab === 'jobs' && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Job Title</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Department</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Applicants</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Posted</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {jobs.map((job) => (
                    <tr key={job.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{job.title}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{job.department}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{job.location}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-blue-100 text-blue-800">
                          {job.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{job.applicants}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{job.posted}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                          job.status === 'Open' ? 'bg-green-100 text-green-800' :
                          job.status === 'Closed' ? 'bg-gray-100 text-gray-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {job.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Applicants Table */}
          {activeTab === 'applicants' && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Applicant</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Position</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Experience</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Applied Date</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {applicants.map((applicant) => (
                    <tr key={applicant.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm text-gray-900">{applicant.name}</p>
                          <p className="text-sm text-gray-500">{applicant.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{applicant.position}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{applicant.experience}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{applicant.appliedDate}</td>
                      <td className="px-6 py-4">
                        <select
                          value={applicant.status}
                          onChange={(e) => updateApplicantStatus(applicant.id, e.target.value as Applicant['status'])}
                          className={`px-2.5 py-1 rounded-full text-xs border-0 focus:ring-2 focus:ring-indigo-500 ${
                            applicant.status === 'New' ? 'bg-blue-100 text-blue-800' :
                            applicant.status === 'Screening' ? 'bg-purple-100 text-purple-800' :
                            applicant.status === 'Interview' ? 'bg-amber-100 text-amber-800' :
                            applicant.status === 'Offer' ? 'bg-green-100 text-green-800' :
                            'bg-red-100 text-red-800'
                          }`}
                        >
                          <option>New</option>
                          <option>Screening</option>
                          <option>Interview</option>
                          <option>Offer</option>
                          <option>Rejected</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => setSelectedApplicant(applicant)}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Applicant Detail Modal */}
      {selectedApplicant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-900">Applicant Details</h3>
                <button 
                  onClick={() => setSelectedApplicant(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <h4 className="text-gray-900 mb-2">{selectedApplicant.name}</h4>
                <p className="text-sm text-gray-600">{selectedApplicant.position}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email</p>
                  <p className="text-gray-900">{selectedApplicant.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Phone</p>
                  <p className="text-gray-900">{selectedApplicant.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Experience</p>
                  <p className="text-gray-900">{selectedApplicant.experience}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Applied Date</p>
                  <p className="text-gray-900">{selectedApplicant.appliedDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Status</p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                    selectedApplicant.status === 'New' ? 'bg-blue-100 text-blue-800' :
                    selectedApplicant.status === 'Screening' ? 'bg-purple-100 text-purple-800' :
                    selectedApplicant.status === 'Interview' ? 'bg-amber-100 text-amber-800' :
                    selectedApplicant.status === 'Offer' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {selectedApplicant.status}
                  </span>
                </div>
              </div>
              <div>
                <h4 className="text-gray-900 mb-3">Resume</h4>
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <span className="text-sm text-gray-900">{selectedApplicant.resume}</span>
                  <button className="text-sm text-indigo-600 hover:text-indigo-700">Download</button>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Move to Interview
                </button>
                <button className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2">
                  <XCircle className="w-4 h-4" />
                  Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Post Job Modal */}
      {showJobModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-900">Post New Job</h3>
                <button 
                  onClick={() => setShowJobModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Job Title</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Department</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option>Engineering</option>
                      <option>Product</option>
                      <option>Marketing</option>
                      <option>Sales</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Contract</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Location</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Job Description</label>
                  <textarea 
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowJobModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    Post Job
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
