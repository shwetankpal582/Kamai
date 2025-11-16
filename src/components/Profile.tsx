import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  Camera, 
  User, 
  Mail, 
  Phone, 
  Calendar,
  MapPin,
  Edit2,
  Check,
  X,
  Cake
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  profileImage: string;
}

export default function Profile() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1990-01-15',
    gender: 'male',
    profileImage: ''
  });
  const [editedData, setEditedData] = useState<ProfileData>(profileData);
  const [imagePreview, setImagePreview] = useState<string>('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = () => {
    const saved = localStorage.getItem('userProfile');
    if (saved) {
      const data = JSON.parse(saved);
      setProfileData(data);
      setEditedData(data);
      setImagePreview(data.profileImage);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setEditedData(prev => ({ ...prev, profileImage: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setProfileData(editedData);
    localStorage.setItem('userProfile', JSON.stringify(editedData));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData(profileData);
    setImagePreview(profileData.profileImage);
    setIsEditing(false);
  };

  const getInitials = () => {
    return `${profileData.firstName.charAt(0)}${profileData.lastName.charAt(0)}`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-20">
      {/* Header */}
      <div className="bg-white sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h1>My Profile</h1>
          </div>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-[#00A884] text-white rounded-xl hover:bg-[#008f6f] transition-colors flex items-center gap-2"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-[#00A884] text-white rounded-xl hover:bg-[#008f6f] transition-colors flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                Save
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Picture & Quick Info */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-24"
            >
              {/* Profile Picture */}
              <div className="relative w-32 h-32 mx-auto mb-4">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-[#00A884] to-[#00A884]/80 flex items-center justify-center">
                  {imagePreview || profileData.profileImage ? (
                    <img
                      src={imagePreview || profileData.profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-white text-4xl">{getInitials()}</span>
                  )}
                </div>
                {isEditing && (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 w-10 h-10 bg-[#00A884] rounded-full flex items-center justify-center shadow-lg hover:bg-[#008f6f] transition-colors"
                  >
                    <Camera className="w-5 h-5 text-white" />
                  </button>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              <div className="text-center">
                <h2 className="mb-1">{profileData.firstName} {profileData.lastName}</h2>
                <p className="text-sm text-gray-500 mb-4">{profileData.email}</p>
                
                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <p className="text-2xl font-semibold text-[#00A884]">12</p>
                    <p className="text-xs text-gray-500">Total Orders</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-semibold text-[#FF8C42]">8</p>
                    <p className="text-xs text-gray-500">Favorites</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Detailed Information */}
          <div className="lg:col-span-2 space-y-4">
            {/* Personal Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
            >
              <h3 className="mb-4 pb-3 border-b border-gray-100">Personal Information</h3>
              
              <div className="space-y-4">
                {/* First Name */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">First Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedData.firstName}
                      onChange={(e) => setEditedData(prev => ({ ...prev, firstName: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
                      placeholder="First name"
                    />
                  ) : (
                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl">
                      <User className="w-5 h-5 text-gray-400" />
                      <span>{profileData.firstName}</span>
                    </div>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Last Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedData.lastName}
                      onChange={(e) => setEditedData(prev => ({ ...prev, lastName: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
                      placeholder="Last name"
                    />
                  ) : (
                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl">
                      <User className="w-5 h-5 text-gray-400" />
                      <span>{profileData.lastName}</span>
                    </div>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Email Address</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={editedData.email}
                      onChange={(e) => setEditedData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
                      placeholder="Email address"
                    />
                  ) : (
                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <span>{profileData.email}</span>
                    </div>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Phone Number</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editedData.phone}
                      onChange={(e) => setEditedData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
                      placeholder="Phone number"
                    />
                  ) : (
                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl">
                      <Phone className="w-5 h-5 text-gray-400" />
                      <span>{profileData.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Additional Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
            >
              <h3 className="mb-4 pb-3 border-b border-gray-100">Additional Information</h3>
              
              <div className="space-y-4">
                {/* Date of Birth */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Date of Birth</label>
                  {isEditing ? (
                    <input
                      type="date"
                      value={editedData.dateOfBirth}
                      onChange={(e) => setEditedData(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
                    />
                  ) : (
                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl">
                      <Cake className="w-5 h-5 text-gray-400" />
                      <span>{formatDate(profileData.dateOfBirth)}</span>
                    </div>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Gender</label>
                  {isEditing ? (
                    <div className="grid grid-cols-3 gap-3">
                      {['male', 'female', 'other'].map((gender) => (
                        <button
                          key={gender}
                          onClick={() => setEditedData(prev => ({ ...prev, gender }))}
                          className={`px-4 py-3 rounded-xl border-2 transition-all capitalize ${
                            editedData.gender === gender
                              ? 'border-[#00A884] bg-[#00A884]/5 text-[#00A884]'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          {gender}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl">
                      <User className="w-5 h-5 text-gray-400" />
                      <span className="capitalize">{profileData.gender}</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Account Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
            >
              <h3 className="mb-4 pb-3 border-b border-gray-100">Account Settings</h3>
              
              <div className="space-y-3">
                <Link to="/change-password" className="w-full px-4 py-3 text-left rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-between">
                  <div>
                    <p className="font-medium">Change Password</p>
                    <p className="text-xs text-gray-500">Update your account password</p>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
                </Link>
                
                <button className="w-full px-4 py-3 text-left rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-between">
                  <div>
                    <p className="font-medium">Deactivate Account</p>
                    <p className="text-xs text-gray-500">Temporarily disable your account</p>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
                </button>
                
                <button className="w-full px-4 py-3 text-left rounded-xl hover:bg-red-50 transition-colors flex items-center justify-between text-red-600">
                  <div>
                    <p className="font-medium">Delete Account</p>
                    <p className="text-xs text-red-400">Permanently delete your account and data</p>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-red-400 rotate-180" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}