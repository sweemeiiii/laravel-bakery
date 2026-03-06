import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import 'froala-editor/css/froala_style.min.css';
import 'froala-editor/css/froala_editor.pkgd.min.css';
import FroalaEditorComponent from 'react-froala-wysiwyg';
import 'froala-editor/js/plugins.pkgd.min.js';

export default function Edit({ auth, product, categories }) {
    // 1. Setup local state for previews
    // For Edit, we show the current product image as the initial main preview
    const [mainPreview, setMainPreview] = useState(product.image_url);
    const [otherPreviews, setOtherPreviews] = useState([]);

    const { data, setData, post, processing, errors } = useForm({
        _method: "put", 
        name: product.name,
        description: product.description || '',
        price: product.price,
        stock: product.stock,
        category_id: product.category_id,
        image: null,
        other_images: [],
        variants: product.variants || [],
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
        // Note: Using post() with _method: "put" is the correct way to handle files in Inertia/Laravel
        post(route('admin.products.update', product.id));
    };

    const handleDeleteExistingImage = (imageId) => {
        if (confirm('Are you sure you want to delete this existing image?')) {
            router.delete(route('admin.products.images.destroy', imageId), {
                preserveScroll: true,
            });
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Edit Product: {product.name}</h2>}
        >
            <Head title="Edit Product" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <form onSubmit={submit} encType="multipart/form-data">
                                
                                {/* Product Info Fields */}
                                <div className="mb-4">
                                    <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Product Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                    />
                                    {errors.name && <div className="text-red-500 text-xs italic">{errors.name}</div>}
                                </div>

                                <div className="flex gap-4 mb-4">
                                    <div className="w-1/2">
                                        <label htmlFor="price" className="block text-gray-700 font-bold mb-2">Price (MYR)</label>
                                        <input
                                            id="price"
                                            type="number"
                                            step="0.01"
                                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                                            value={data.price}
                                            onChange={(e) => setData('price', e.target.value)}
                                        />
                                    </div>
                                    <div className="w-1/2">
                                        <label htmlFor="stock" className="block text-gray-700 font-bold mb-2">Stock {data.variants.length > 0 && <span className="text-xs font-normal text-blue-600">(Auto-calculated)</span>}</label>
                                        <input
                                            id="stock"
                                            type="number"
                                            className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 ${data.variants.length > 0 ? 'bg-gray-100' : ''}`}
                                            value={data.stock}
                                            onChange={(e) => setData('stock', e.target.value)}
                                            readOnly={data.variants.length > 0}
                                        />
                                    </div>
                                </div>

                                {/* Variants Section */}
                                <div className="mb-6 border p-4 rounded bg-gray-50">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-lg font-bold text-gray-700">Product Variants (Sizes/Options)</h3>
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
                                                    placeholder="Size/Option"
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
                                                    placeholder="Override Price"
                                                />
                                            </div>
                                            <div className="w-1/4">
                                                <label className="block text-xs font-bold text-gray-600 mb-1">Stock</label>
                                                <input
                                                    type="number"
                                                    value={variant.stock}
                                                    onChange={(e) => updateVariant(index, 'stock', e.target.value)}
                                                    className="shadow border rounded w-full py-1 px-2 text-sm"
                                                    placeholder="Qty"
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

                                <div className="mb-6">
                                    <label htmlFor="category_id" className="block text-gray-700 font-bold mb-2">Category</label>
                                    <select
                                        id="category_id"
                                        className="shadow border rounded w-full py-2 px-3"
                                        value={data.category_id}
                                        onChange={(e) => setData('category_id', e.target.value)}
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((c) => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>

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

                                <hr className="mb-6" />

                                {/* IMAGE UPLOAD SECTION */}
                                <div className="flex flex-col md:flex-row gap-6 mb-6">
                                    
                                    {/* Main Image Edit */}
                                    <div className="flex-1">
                                        <label className="block text-gray-700 font-bold mb-2 text-sm">主照片 (Main Image)</label>
                                        <div className="relative border-2 border-dashed border-gray-300 rounded-lg h-52 flex items-center justify-center bg-gray-50 overflow-hidden group hover:border-blue-400 transition-colors">
                                            <input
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
                                                    <img src={mainPreview} className="w-full h-full object-cover" alt="Main" />
                                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                                        <span className="text-white text-xs font-bold bg-black/50 px-2 py-1 rounded">点击更换 (Click to Change)</span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="text-center">
                                                    <span className="text-4xl text-gray-300">+</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* New Other Images Upload (Multiple) */}
                                    <div className="flex-1">
                                        <label className="block text-gray-700 font-bold mb-2 text-sm">新增副照片 (Add More Images)</label>
                                        <div className="relative border-2 border-dashed border-gray-300 rounded-lg min-h-[13rem] flex flex-col items-center justify-center bg-gray-50 group hover:border-blue-400 transition-colors">
                                            <input
                                                type="file"
                                                multiple
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                accept="image/*"
                                                onChange={(e) => {
                                                    const newFiles = Array.from(e.target.files);
                                                    setData('other_images', [...data.other_images, ...newFiles]);
                                                    const newUrls = newFiles.map(file => URL.createObjectURL(file));
                                                    setOtherPreviews(prev => [...prev, ...newUrls]);
                                                }}
                                            />
                                            {otherPreviews.length > 0 ? (
                                                <div className="w-full p-2 grid grid-cols-3 gap-2">
                                                    {otherPreviews.map((url, index) => (
                                                        <div key={index} className="relative h-20 group/item">
                                                            <img src={url} className="w-full h-full object-cover rounded border border-blue-200" />
                                                            <button 
                                                                type="button"
                                                                onClick={(e) => {
                                                                    e.preventDefault();
                                                                    setOtherPreviews(otherPreviews.filter((_, i) => i !== index));
                                                                    setData('other_images', data.other_images.filter((_, i) => i !== index));
                                                                }}
                                                                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center z-30"
                                                            >×</button>
                                                        </div>
                                                    ))}
                                                    <div className="h-20 border-2 border-dotted border-gray-200 rounded flex items-center justify-center text-gray-400 text-xl">+</div>
                                                </div>
                                            ) : (
                                                <div className="text-center pointer-events-none">
                                                    <span className="text-4xl text-gray-300">+</span>
                                                    <p className="text-sm text-gray-500">点击添加新照片</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* EXISTING IMAGES LIST (Already on Server) */}
                                {product.images && product.images.length > 0 && (
                                    <div className="mb-6 bg-gray-50 p-4 rounded-lg border">
                                        <p className="block text-gray-700 font-bold mb-3 text-sm italic underline">现有副照片 (Existing Images):</p>
                                        <div className="flex flex-wrap gap-4">
                                            {product.images.map((img) => (
                                                <div key={img.id} className="relative group w-24 h-24">
                                                    <img src={img.image_url} alt="Existing" className="w-full h-full object-cover rounded border bg-white" />
                                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDeleteExistingImage(img.id)}
                                                            className="text-white bg-red-600 rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-700 shadow-lg"
                                                            title="Permanently Delete"
                                                        >
                                                            &times;
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-xs text-gray-400 mt-2">* 删除现有照片将立即生效并无法撤销。</p>
                                    </div>
                                )}

                                <div className="flex items-center justify-between mt-8 pt-6 border-t">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded shadow disabled:opacity-50"
                                    >
                                        {processing ? 'Saving Changes...' : 'Update Product'}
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