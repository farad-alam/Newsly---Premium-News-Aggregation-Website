import React, { useState } from "react";
import { motion } from "framer-motion";
import { Upload, Building2, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createPublisher } from "@/apiHandler/publisherApiHandler";
import Swal from "sweetalert2";

const AddPublisher = () => {
  const [formData, setFormData] = useState({
    name: "",
    logo: null,
  });
  const [logoPreview, setLogoPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setError("Please select a valid image file");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError("File size must be less than 5MB");
        return;
      }

      setFormData((prev) => ({
        ...prev,
        logo: file,
      }));

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setLogoPreview(e.target.result);
      };
      reader.readAsDataURL(file);
      setError("");
    }
  };

  const uploadToImgBB = async (file) => {
    const imgbb_aikey = import.meta.env.VITE_IMGBB_API_KEY;
    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${imgbb_aikey}`,
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (result.success) {
        return result; // result.data.url contains the image URL
      } else {
        throw new Error("Image upload failed");
      }
    } catch (error) {
      console.error("Upload Error:", error.message);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Publisher name is required");
      return;
    }

    if (!formData.logo) {
      setError("Publisher logo is required");
      return;
    }

    setUploading(true);
    setError("");

    try {
      // Upload image to ImgBB (simulated)
      const uploadResponse = await uploadToImgBB(formData.logo);
      const logoUrl = uploadResponse.data.url;

      // Create publisher object
      const newPublisher = {
        name: formData.name,
        logo: logoUrl,
      };

      // create in database
      const dbPublisher = await createPublisher(newPublisher);
      if (!dbPublisher.success) {
        Swal.fire({
          icon: "error",
          title: "Failed to create Publisher in DB",
          text: dbPublisher.error
        });
      }

      // Reset form
      setFormData({ name: "", logo: null });
      setLogoPreview("");
      setSuccess(true);

      // Hide success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      setError("Failed to upload logo. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold">Add Publisher</h1>
        <p className="text-muted-foreground mt-2">
          Add a new publisher to your platform
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building2 className="w-5 h-5 mr-2" />
                Publisher Information
              </CardTitle>
              <CardDescription>
                Enter the details for the new publisher
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Success Message */}
                {success && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center p-4 bg-green-50 border border-green-200 rounded-lg"
                  >
                    <Check className="w-5 h-5 text-green-600 mr-2" />
                    <span className="text-green-800">
                      Publisher added successfully!
                    </span>
                  </motion.div>
                )}

                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center p-4 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
                    <span className="text-red-800">{error}</span>
                  </motion.div>
                )}

                {/* Publisher Name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Publisher Name *
                  </label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter publisher name"
                    required
                  />
                </div>

                {/* Logo Upload */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Publisher Logo *
                  </label>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="logo-upload"
                    />
                    <label
                      htmlFor="logo-upload"
                      className="cursor-pointer flex flex-col items-center space-y-2"
                    >
                      {logoPreview ? (
                        <img
                          src={logoPreview}
                          alt="Logo preview"
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                      ) : (
                        <Upload className="w-12 h-12 text-muted-foreground" />
                      )}
                      <div className="text-sm">
                        <span className="font-medium text-primary">
                          Click to upload
                        </span>
                        <span className="text-muted-foreground">
                          {" "}
                          or drag and drop
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        PNG, JPG, GIF up to 5MB
                      </div>
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <Button type="submit" disabled={uploading} className="w-full">
                  {uploading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Uploading...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <Building2 className="w-4 h-4 mr-2" />
                      Add Publisher
                    </div>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Preview */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>
                How the publisher will appear on the platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Publisher Card Preview */}
                <div className="border rounded-lg p-4 bg-muted/50">
                  <div className="flex items-center space-x-3">
                    {logoPreview ? (
                      <img
                        src={logoPreview}
                        alt="Publisher logo"
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-muted-foreground" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-medium">
                        {formData.name || "Publisher Name"}
                      </h3>
                      <p className="text-sm text-muted-foreground">Publisher</p>
                    </div>
                  </div>
                </div>

                {/* Guidelines */}
                <div className="space-y-3">
                  <h4 className="font-medium">Logo Guidelines:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Recommended size: 200x200 pixels</li>
                    <li>• Format: PNG, JPG, or GIF</li>
                    <li>• Maximum file size: 5MB</li>
                    <li>• Square aspect ratio works best</li>
                    <li>• High contrast for better visibility</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default AddPublisher;
