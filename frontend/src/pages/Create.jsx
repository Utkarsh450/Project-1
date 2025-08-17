  import React from "react";
  import { useContext } from "react";
  import { useForm } from "react-hook-form";
  import { nanoid } from "nanoid";
  import { PromptContextData } from "../Context/PromptContext";
  import axios from "../utils/axiosConfig";

  const CreatePrompt = () => {
    const [Prompts, setPrompts] = useContext(PromptContextData);
    const SubmitHandler = (e)=>{
      const arr = e.good.split(" ");
      const newObj = {
        id: nanoid(8),
        title: e.title,
        details: e.details,
        tags: [...arr]
      }
      
      setPrompts((prev)=> [...prev, newObj]);
      localStorage.setItem("Prompts", JSON.stringify([...Prompts, newObj]));
      axios.post("/prompts",newObj);
      reset();
    }

    const { register, handleSubmit,reset, formState: { errors }} = useForm();
    return (
        <div className="w-full h-screen bg-white p-8 rounded-2xl font-[Agency FB]">
          <h1 className="text-lg font-bold text-gray-800 mb-6">
            Create a New Prompt
          </h1>

          <form className="space-y-6" onSubmit={handleSubmit(SubmitHandler)}>
            {/* Prompt Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title
              </label>
              <input
              {...register("title", { required: "title is required"})}
                type="text"
                placeholder="Enter prompt title"
                className="w-ex px-4 py-2 block border outline-none text-sm rounded-xl"
              />
              {errors.title &&
              <small className="text-sm text-red-500">{errors.title.message}</small>}
            </div>

            {/* Prompt Text */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prompt
              </label>
              <textarea
              {...register("details",{required: "Prompt is required"})}
                placeholder="Write your prompt here..."
                rows="5"
                className="w-md px-4 py-2 block outline-none text-sm border rounded-xl"
              ></textarea>
              {errors.details &&
              <small className="text-sm text-red-500">{errors.details.message}</small>}
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags (comma separated)
              </label>
              <input
              {...register("good", {required: "required"})}
                type="text"
                placeholder="e.g. AI, coding, design"
                className="w-sm px-4 py-2 border text-sm block outline-none rounded-xl"
              />
              {errors.good &&
              <small className="text-sm text-red-500">{errors.good.message}</small>}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="bg-sky-500 font-semibold active:scale-95 text-white px-3 py-2 rounded-xl outline-none hover:bg-sky-600 transition-all"
              >
                Create Prompt
              </button>
            </div>
          </form>
        </div>
    );
  };

  export default CreatePrompt;
