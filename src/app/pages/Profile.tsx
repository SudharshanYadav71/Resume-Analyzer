import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';

export function Profile() {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Experienced software engineer with a passion for building great products.',
  });

  const handleSave = () => {
    setEditing(false);
    alert('Profile updated successfully!');
  };

  const handleEditProfile = () => {
    setEditing(true);
  };

  return (
    <Layout
      title="My Profile"
      actions="profile"
      onEditProfile={handleEditProfile}
    >
      <div className="max-w-2xl mx-auto">
        <div className="bg-card border border-border rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.25)] p-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-3xl">
              JD
            </div>
            <div>
              <h2>{formData.name}</h2>
              <p className="text-muted-foreground">{formData.email}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-2">Full Name</label>
              {editing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
              ) : (
                <p>{formData.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2">Email</label>
              {editing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
              ) : (
                <p>{formData.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2">Phone</label>
              {editing ? (
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
              ) : (
                <p>{formData.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2">Location</label>
              {editing ? (
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
              ) : (
                <p>{formData.location}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2">Bio</label>
              {editing ? (
                <textarea
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  rows={4}
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                />
              ) : (
                <p>{formData.bio}</p>
              )}
            </div>

            {editing && (
              <div className="flex gap-3 pt-4">
                <Button variant="primary" onClick={handleSave}>
                  Save Changes
                </Button>
                <Button variant="ghost" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
