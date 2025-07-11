import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const customTagStyle = {
  control: (base) => ({
    ...base,
    backgroundColor: "oklch(20.5% 0 0)", // Tailwind gray-800
    borderColor: "oklch(37.1% 0 0)", // Tailwind gray-700
    color: "oklch(97% 0 0)", // Tailwind gray-100
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: "oklch(20.5% 0 0)",
    color: "oklch(97% 0 0)",
  }),
  option: (base, { isFocused, isSelected }) => ({
    ...base,
    backgroundColor: isSelected
      ? "#4b5563" // gray-600
      : isFocused
      ? "oklch(37.1% 0 0)" // gray-700
      : "oklch(20.5% 0 0)", // gray-800
    color: "#f9fafb",
  }),
  multiValue: (base) => ({
    ...base,
    backgroundColor: "oklch(37.1% 0 0)", // gray-700
  }),
  multiValueLabel: (base) => ({
    ...base,
    color: "#f9fafb",
  }),
  input: (base) => ({
    ...base,
    color: "#f9fafb",
  }),
  placeholder: (base) => ({
    ...base,
    color: "#9ca3af", // gray-400
  }),
  singleValue: (base) => ({
    ...base,
    color: "#f9fafb",
  }),
};



const tagOptions = [
  { value: "technology", label: "Technology" },
  { value: "health", label: "Health" },
  { value: "finance", label: "Finance" },
  { value: "lifestyle", label: "Lifestyle" },
];

const publishers = [
  { id: 1, name: "TechCrunch" },
  { id: 2, name: "Wired" },
  { id: 3, name: "BBC" },
];

const AddArticleForm = () => {
  const [uploading, setUploading] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setUploading(true);

    // Upload image to imgbb
    const formData = new FormData();
    formData.append("image", data.image[0]);

    const imgbbApiKey = "YOUR_IMGBB_API_KEY"; // replace with your key

    try {
      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
        {
          method: "POST",
          body: formData,
        }
      );
      const imgData = await res.json();
      const imageUrl = imgData.data.url;

      const finalData = {
        title: data.title,
        image: imageUrl,
        publisher: data.publisher,
        tags: data.tags.map((tag) => tag.value),
        description: data.description,
      };

      console.log("Final Form Data:", finalData);

      // Here you would POST to your backend API
      reset();
    } catch (err) {
      console.error("Image upload failed:", err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-10 w-full mx-auto p-6 border rounded-xl shadow"
    >
      <div className="space-y-2">
        <Label>Title</Label>
        <Input
          {...register("title", { required: "Title is required" })}
          placeholder="Enter article title"
        />
        {errors.title && (
          <p className="text-red-500 text-sm">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label>Image</Label>
        <Input
          type="file"
          accept="image/*"
          {...register("image", { required: "Image is required" })}
        />
        {errors.image && (
          <p className="text-red-500 text-sm">{errors.image.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label>Publisher</Label>
        <select
          {...register("publisher", { required: "Publisher is required" })}
          className="w-full mt-1 p-2 rounded-md  bg-neutral-900 border border-neutral-700"
        >
          <option value="">Select publisher</option>
          {publishers.map((pub) => (
            <option key={pub.id} value={pub.name}>
              {pub.name}
            </option>
          ))}
        </select>
        {errors.publisher && (
          <p className="text-red-500 text-sm">{errors.publisher.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label>Tags</Label>
        <Controller
          name="tags"
          control={control}
          rules={{ required: "Please select at least one tag" }}
          render={({ field }) => (
            <Select
              {...field}
              isMulti
              options={tagOptions}
              className="react-select-container"
              classNamePrefix="react-select"
              styles={customTagStyle}

            />
          )}
        />
        {errors.tags && (
          <p className="text-red-500 text-sm">{errors.tags.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea
          {...register("description", { required: "Description is required" })}
          placeholder="Write a short description..."
        />
        {errors.description && (
          <p className="text-red-500 text-sm">{errors.description.message}</p>
        )}
      </div>

      <Button type="submit" disabled={uploading}>
        {uploading ? "Uploading..." : "Submit Article"}
      </Button>
    </form>
  );
};

export default AddArticleForm;

