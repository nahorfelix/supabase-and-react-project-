import { useState } from 'react';
import { Star, TrendingUp, Award, Plus, Eye } from 'lucide-react';

type Review = {
  id: string;
  employeeName: string;
  employeeId: string;
  reviewPeriod: string;
  reviewDate: string;
  reviewer: string;
  overallRating: number;
  technical: number;
  communication: number;
  teamwork: number;
  leadership: number;
  status: 'Completed' | 'Pending' | 'Scheduled';
  comments: string;
};

const mockReviews: Review[] = [
  {
    id: 'REV001',
    employeeName: 'Sarah Chen',
    employeeId: 'EMP001',
    reviewPeriod: 'Q4 2025',
    reviewDate: '2025-12-01',
    reviewer: 'John Manager',
    overallRating: 4.5,
    technical: 5,
    communication: 4,
    teamwork: 4.5,
    leadership: 4.5,
    status: 'Completed',
    comments: 'Exceptional technical skills and great team collaboration.',
  },
  {
    id: 'REV002',
    employeeName: 'Mike Johnson',
    employeeId: 'EMP002',
    reviewPeriod: 'Q4 2025',
    reviewDate: '2025-12-15',
    reviewer: 'Jane Director',
    overallRating: 4.2,
    technical: 4,
    communication: 4.5,
    teamwork: 4,
    leadership: 4.5,
    status: 'Scheduled',
    comments: '',
  },
  {
    id: 'REV003',
    employeeName: 'Emma Wilson',
    employeeId: 'EMP003',
    reviewPeriod: 'Q4 2025',
    reviewDate: '2025-11-28',
    reviewer: 'John Manager',
    overallRating: 4.0,
    technical: 3.5,
    communication: 4.5,
    teamwork: 4.5,
    leadership: 3.5,
    status: 'Completed',
    comments: 'Strong communicator with room for technical growth.',
  },
];

const performanceStats = [
  { label: 'Average Rating', value: '4.2', icon: Star, color: 'bg-yellow-500' },
  { label: 'Reviews Completed', value: '142', icon: Award, color: 'bg-green-500' },
  { label: 'Pending Reviews', value: '18', icon: TrendingUp, color: 'bg-blue-500' },
];

export function PerformanceReview() {
  const [reviews] = useState<Review[]>(mockReviews);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-2 text-sm text-gray-600">{rating.toFixed(1)}</span>
      </div>
    );
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-gray-900 mb-2">Performance Review</h2>
        <p className="text-gray-600">Track and manage employee performance evaluations</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {performanceStats.map((stat, index) => {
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

      {/* Action Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6">
        <div className="flex justify-end">
          <button 
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Schedule Review
          </button>
        </div>
      </div>

      {/* Reviews Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Employee</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Period</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Reviewer</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Overall Rating</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Review Date</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-gray-900">{review.employeeName}</p>
                      <p className="text-sm text-gray-500">{review.employeeId}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{review.reviewPeriod}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{review.reviewer}</td>
                  <td className="px-6 py-4">
                    <StarRating rating={review.overallRating} />
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{review.reviewDate}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                      review.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      review.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {review.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => setSelectedReview(review)}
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
      </div>

      {/* Review Detail Modal */}
      {selectedReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-900">Performance Review Details</h3>
                <button 
                  onClick={() => setSelectedReview(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <h4 className="text-gray-900 mb-2">{selectedReview.employeeName}</h4>
                <p className="text-sm text-gray-600">
                  {selectedReview.reviewPeriod} • Reviewed by {selectedReview.reviewer}
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Overall Rating</span>
                    <StarRating rating={selectedReview.overallRating} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Technical Skills</span>
                    <StarRating rating={selectedReview.technical} />
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full" 
                      style={{ width: `${(selectedReview.technical / 5) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Communication</span>
                    <StarRating rating={selectedReview.communication} />
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full" 
                      style={{ width: `${(selectedReview.communication / 5) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Teamwork</span>
                    <StarRating rating={selectedReview.teamwork} />
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full" 
                      style={{ width: `${(selectedReview.teamwork / 5) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Leadership</span>
                    <StarRating rating={selectedReview.leadership} />
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full" 
                      style={{ width: `${(selectedReview.leadership / 5) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {selectedReview.comments && (
                <div>
                  <h4 className="text-gray-900 mb-2">Comments</h4>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{selectedReview.comments}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Schedule Review Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-900">Schedule Performance Review</h3>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Employee</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>Select Employee</option>
                    <option>Sarah Chen</option>
                    <option>Mike Johnson</option>
                    <option>Emma Wilson</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Review Period</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>Q4 2025</option>
                    <option>Q1 2026</option>
                    <option>Q2 2026</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Reviewer</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Review Date</label>
                  <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div className="flex gap-3 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    Schedule Review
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
