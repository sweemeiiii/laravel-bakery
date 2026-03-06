import React, { useState } from 'react'; // Added { useState }
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import 'froala-editor/css/froala_style.min.css';
import 'froala-editor/css/froala_editor.pkgd.min.css';
import FroalaEditorComponent from 'react-froala-wysiwyg';
import 'froala-editor/js/plugins.pkgd.min.js';

export default function Create({ auth, categories }) {
    // Hooks MUST be inside the function component
    const [mainPreview, setMainPreview] = useState(null);
    const [otherPreviews, setOtherPreviews] = useState([]);

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        price: '',
        stock: '',
        category_id: '',
        image: null,
        other_images: [],
        variants: [], // { name, price, stock }
    });

    const addVariant = () => {
        setData('variants', [...data.variants, { name: '', price: '', stock: '' }]);
    };

    const removeVariant = (index) => {
        const newVariants = [...data.variants];
        newVariants.splice(index, 1);
        setData('variants', newVariants);
    };

    const updateVariant = (index, field, value) => {
        const newVariants = [...data.variants];
        newVariants[index][field] = value;
        
        // Auto-sum stock
        if (field === 'stock') {
             const totalStock = newVariants.reduce((sum, v) => sum + (parseInt(v.stock) || 0), 0);
             setData(prev => ({ ...prev, variants: newVariants, stock: totalStock }));
        } else {
             setData('variants', newVariants);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.products.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Add New Product</h2>}
        >
            <Head title="Add Product" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <form onSubmit={submit} encType="multipart/form-data">
                                {/* Name */}
                                <div className="mb-4">
                                    <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Product Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                        placeholder="Please enter the product name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                    />
                                    {errors.name && <div className="text-red-500 text-xs italic">{errors.name}</div>}
                                </div>


                                {/* Price & Stock */}
                                <div className="flex gap-4 mb-4">
                                    <div className="w-1/2">
                                        <label htmlFor="price" className="block text-gray-700 font-bold mb-2">Price (MYR)</label>
                                        <input
                                            id="price"
                                            type="number"
                                            step="0.01"
                                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                            placeholder="Please enter the price"
                                            value={data.price}
                                            onChange={(e) => setData('price', e.target.value)}
                                        />
                                        {errors.price && <div className="text-red-500 text-xs italic">{errors.price}</div>}
                                    </div>
                                    <div className="w-1/2">
                                        <label htmlFor="stock" className="block text-gray-700 font-bold mb-2">Stock {data.variants.length > 0 && <span className="text-xs font-normal text-blue-600">(Auto-calculated from variants)</span>}</label>
                                        <input
                                            id="stock"
                                            type="number"
                                            className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${data.variants.length > 0 ? 'bg-gray-100' : ''}`}
                                            placeholder="The stock quantity will be auto-calculated if variants are added"
                                            value={data.stock}
                                            onChange={(e) => setData('stock', e.target.value)}
                                            readOnly={data.variants.length > 0}
                                        />
                                        {errors.stock && <div className="text-red-500 text-xs italic">{errors.stock}</div>}
                                    </div>
                                </div>

                                {/* Variants Section */}
                                <div className="mb-6 border p-4 rounded bg-gray-50">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-lg font-bold text-gray-700">Product Variants (Regular/Large)</h3>
                                        <button 
                                            type="button"
                                            onClick={addVariant}
                                            className="bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded text-sm"
                                        >
                                            + Add Variant
                                        </button>
                                    </div>
                                    
                                    {data.variants.length === 0 && (
                                        <p className="text-sm text-gray-500 italic">No variants added. The product will use the main price and stock.</p>
                                    )}

                                    {data.variants.map((variant, index) => (
                                        <div key={index} className="flex gap-4 mb-2 items-end bg-white p-3 rounded shadow-sm border">
                                            <div className="flex-1">
                                                <label className="block text-xs font-bold text-gray-600 mb-1">Name (e.g. Regular)</label>
                                                <input
                                                    type="text"
                                                    value={variant.name}
                                                    onChange={(e) => updateVariant(index, 'name', e.target.value)}
                                                    className="shadow border rounded w-full py-1 px-2 text-sm"
                                                    placeholder="Please enter the variant name (e.g. Regular, Large)"
                                                />
                                            </div>
                                            <div className="w-1/4">
                                                <label className="block text-xs font-bold text-gray-600 mb-1">Price</label>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    value={variant.price}
                                                    onChange={(e) => updateVariant(index, 'price', e.target.value)}
                                                    className="shadow border rounded w-full py-1 px-2 text-sm"
                                                    placeholder="Please enter the price"
                                                />
                                            </div>
                                            <div className="w-1/4">
                                                <label className="block text-xs font-bold text-gray-600 mb-1">Stock</label>
                                                <input
                                                    type="number"
                                                    value={variant.stock}
                                                    onChange={(e) => updateVariant(index, 'stock', e.target.value)}
                                                    className="shadow border rounded w-full py-1 px-2 text-sm"
                                                    placeholder="Please enter the stock quantity"
                                                />
                                            </div>
                                            <button 
                                                type="button"
                                                onClick={() => removeVariant(index)}
                                                className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-2 rounded text-xs h-8"
                                            >
                                                X
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                {/* Category */}
                                <div className="mb-4">
                                    <label htmlFor="category_id" className="block text-gray-700 font-bold mb-2">Category</label>
                                    <select
                                        id="category_id"
                                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                        value={data.category_id}
                                        onChange={(e) => setData('category_id', e.target.value)}
                                    >
                                        <option value="">Please Select a category</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>{category.name}</option>
                                        ))}
                                    </select>
                                    {errors.category_id && <div className="text-red-500 text-xs italic">{errors.category_id}</div>}
                                </div>

                                {/* Description */}
                                <div className="mb-4">
                                    <label className="block text-gray-700 font-bold mb-2">Description</label>
                                    <div className="min-h-[200px] border rounded">
                                        <FroalaEditorComponent
                                            tag='textarea'
                                            model={data.description}
                                            onModelChange={(content) => setData('description', content)}
                                            config={{
                                                placeholderText: "Type weight, dimensions, and storage info here...",
                                                toolbarButtons: ['bold', 'italic', 'underline', 'strikeThrough', '|', 'formatOL', 'formatUL', 'insertTable', '|', 'undo', 'redo'],
                                                heightMin: 200,
                                            }}
                                        />
                                    </div>
                                    {errors.description && <div className="text-red-500 text-xs italic">{errors.description}</div>}
                                </div>

                                {/* IMAGE UPLOAD SECTION */}
                                <div className="flex gap-4 mb-6">
                                    {/* Main Product Image */}
                                    <div className="flex-1">
                                        <label className="block text-gray-700 font-bold mb-2 text-sm">主照片 (Main Image)</label>
                                        <div className="relative border-2 border-dashed border-gray-300 rounded-lg h-48 flex flex-col items-center justify-center bg-white overflow-hidden group hover:border-blue-400 transition-colors">
                                            <input
                                                id="image"
                                                type="file"
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                                                accept="image/*"
                                                onChange={(e) => {
                                                    const file = e.target.files[0];
                                                    if (file) {
                                                        setData('image', file);
                                                        setMainPreview(URL.createObjectURL(file));
                                                    }
                                                }}
                                            />
                                            {mainPreview ? (
                                                <div className="relative w-full h-full">
                                                    <img src={mainPreview} className="w-full h-full object-cover" alt="Main Preview" />
                                                    <button 
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            setMainPreview(null); 
                                                            setData('image', null);
                                                        }}
                                                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 z-30 flex items-center justify-center hover:bg-red-600 shadow-md"
                                                    >×</button>
                                                </div>
                                            ) : (
                                                <div className="text-center pointer-events-none">
                                                    <span className="text-4xl text-gray-300 group-hover:text-blue-500 transition-colors">+</span>
                                                    <p className="text-sm text-gray-500 mt-1">点击上传</p>
                                                </div>
                                            )}
                                        </div>
                                        {errors.image && <div className="text-red-500 text-xs italic mt-1">{errors.image}</div>}
                                    </div>

                                    {/* Other Images (Multiple) */}
                                    <div className="flex-1">
                                        <label className="block text-gray-700 font-bold mb-2 text-sm">副照片 (Other Images)</label>
                                        <div className="relative border-2 border-dashed border-gray-300 rounded-lg min-h-[12rem] flex flex-col items-center justify-center bg-white overflow-hidden group hover:border-blue-400 transition-colors">
                                            
                                            {/* The Hidden Input */}
                                            <input
                                                id="other_images"
                                                type="file"
                                                multiple
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                accept="image/*"
                                                onChange={(e) => {
                                                    const newFiles = Array.from(e.target.files);
                                                    const updatedFiles = [...data.other_images, ...newFiles];
                                                    setData('other_images', updatedFiles);
                                                    
                                                    const newUrls = newFiles.map(file => URL.createObjectURL(file));
                                                    setOtherPreviews((prev) => [...prev, ...newUrls]);
                                                }}
                                            />

                                            {otherPreviews.length > 0 ? (
                                                <div className="w-full p-2 grid grid-cols-3 gap-2">
                                                    {otherPreviews.map((url, index) => (
                                                        <div key={index} className="relative h-20 group/item">
                                                            <img src={url} className="w-full h-full object-cover rounded shadow-sm border" />
                                                            {/* Remove single image button */}
                                                            <button 
                                                                type="button"
                                                                onClick={(e) => {
                                                                    e.preventDefault();
                                                                    // Logic to remove this specific image
                                                                    const newPreviews = otherPreviews.filter((_, i) => i !== index);
                                                                    const newFiles = data.other_images.filter((_, i) => i !== index);
                                                                    setOtherPreviews(newPreviews);
                                                                    setData('other_images', newFiles);
                                                                }}
                                                                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center z-30 opacity-0 group-hover/item:opacity-100 transition-opacity"
                                                            >×</button>
                                                        </div>
                                                    ))}
                                                    {/* Visual indicator that you can click to add more */}
                                                    <div className="h-20 border-2 border-dotted border-gray-200 rounded flex items-center justify-center text-gray-400 text-xl">
                                                        +
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="text-center pointer-events-none">
                                                    <span className="text-4xl text-gray-300 group-hover:text-blue-500 transition-colors">+</span>
                                                    <p className="text-sm text-gray-500 mt-1">多选上传</p>
                                                </div>
                                            )}
                                        </div>
                                        {errors.other_images && <div className="text-red-500 text-xs italic mt-1">{errors.other_images}</div>}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mt-6">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
                                    >
                                        {processing ? 'Processing...' : 'Create Product'}
                                    </button>
                                    <Link
                                        href={route('admin.products.index')}
                                        className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                    >
                                        Cancel
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}