import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { useParams } from "react-router-dom"; // <-- to get articleID from URL
import {
  fetchArticleById,
  updateArticle,
} from "@/apiHandler/ArticleApiHandler"; // <-- Your API
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useArticles } from "@/context/ArticleContext";
// import { tagOptions } from "@/components/TagOptions";
// import { customTagStyle } from "@/styles/selectStyles";
import Swal from "sweetalert2";
import { tagOptions } from "../Add Article/add-article-form";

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

const EditArticleForm = () => {
  const { articleID } = useParams(); // <-- /edit/:articleID
  const [uploading, setUploading] = useState(false);
  const [initialImage, setInitialImage] = useState(null);
  const { publishers } = useArticles();
//   const tagOptions = tagOptions;
  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const fetchArticle = async () => {
      const response = await fetchArticleById(articleID); // Your API call
      if (response?.success) {
        const article = response.data.data;
        setInitialImage(article.image);

        reset({
          title: article.title,
          description: article.description,
          publisher: article.publisher._id,
        });

        setValue(
          "tags",
          article.tags.map((tag) => ({
            label: tag,
            value: tag.toLowerCase().replace(/\s+/g, "-"),
          }))
        );
      }
    };

    fetchArticle();
  }, [articleID, reset, setValue]);

  const onSubmit = async (data) => {
    setUploading(true);
    let imageUrl = initialImage;

    if (data.image && data.image.length > 0) {
      // Upload only if user selected a new image
      const formData = new FormData();
      formData.append("image", data.image[0]);

      const imgbbApiKey = import.meta.env.VITE_IMGBB_API_KEY;
      try {
        const res = await fetch(
          `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
          {
            method: "POST",
            body: formData,
          }
        );
        const imgData = await res.json();
        imageUrl = imgData.data.url;
      } catch (err) {
        console.error("Image upload failed:", err);
        Swal.fire("Upload Error", "Failed to upload image", "error");
        setUploading(false);
        return;
      }
    }

    const finalData = {
      title: data.title,
      description: data.description,
      image: imageUrl,
      publisher: data.publisher,
      tags: data.tags.map((tag) => tag.value),
    };

    try {
      const result = await updateArticle(articleID, finalData);
      if (result.success) {
        Swal.fire("Success", "Article updated successfully!", "success");
        setInitialImage(imageUrl)
      } else {
        Swal.fire("Error", result.error || "Failed to update article", "error");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Unexpected error occurred", "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-10 w-full mx-auto p-6 border rounded-xl shadow"
    >
      {/* Title */}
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

      {/* Existing Image Preview */}
      {initialImage && (
        <div>
          <Label>Current Image</Label>
          <img src={initialImage} alt="Current" className="w-48 rounded" />
        </div>
      )}

      {/* Optional New Image Upload */}
      <div className="space-y-2">
        <Label>Change Image (optional)</Label>
        <Input type="file" accept="image/*" {...register("image")} />
      </div>

      {/* Publisher */}
      <div className="space-y-2">
        <Label>Publisher</Label>
        <select
          {...register("publisher", { required: "Publisher is required" })}
          className="w-full mt-1 p-2 rounded-md  bg-neutral-900 border border-neutral-700"
        >
          <option value="">Select publisher</option>
          {publishers.map((pub) => (
            <option key={pub._id} value={pub._id}>
              {pub.name}
            </option>
          ))}
        </select>
        {errors.publisher && (
          <p className="text-red-500 text-sm">{errors.publisher.message}</p>
        )}
      </div>

      {/* Tags */}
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

      {/* Description */}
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
        {uploading ? "Updating..." : "Update Article"}
      </Button>
    </form>
  );
};

export default EditArticleForm;
