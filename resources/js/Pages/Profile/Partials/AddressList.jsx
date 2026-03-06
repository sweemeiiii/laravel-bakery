import React, { useState } from 'react';
import { useForm, usePage, router } from '@inertiajs/react';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import Checkbox from '@/Components/Checkbox';
import DangerButton from '@/Components/DangerButton';

export default function AddressList({ className = '', addresses = [] }) {
    const { auth } = usePage().props;
    const [confirmingAddressAdd, setConfirmingAddressAdd] = useState(false);
    
    // Use props if available, or fall back to auth.user.addresses if populated
    // But since we are passing it explicitly now, addresses prop is preferred.
    // const displayAddresses = addresses || auth.user.addresses || []; 
    // Simplify to just use addresses prop
 

    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '',
        last_name: '',
        company: '',
        phone: '',
        address_line_1: '',
        address_line_2: '',
        city: '',
        state: '',
        postal_code: '',
        country: 'Malaysia',
        is_default: false,
    });

    const openModal = () => {
        setConfirmingAddressAdd(true);
    };

    const closeModal = () => {
        setConfirmingAddressAdd(false);
        reset();
    };

    const saveAddress = (e) => {
        e.preventDefault();
        post(route('addresses.store'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
        });
    };

    const deleteAddress = (id) => {
        if(confirm('Are you sure you want to delete this address?')) {
            router.delete(route('addresses.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    return (
        <section className={className}>
            <header className="flex justify-between items-center">
                <h2 className="text-lg font-medium text-gray-900">Addresses</h2>
                <button 
                    onClick={openModal}
                    className="text-sm text-red-600 font-medium hover:text-red-800"
                >
                    + Add
                </button>
            </header>

            <div className="mt-4 space-y-4">
                {addresses.length === 0 ? (
                    <div className="bg-gray-50 border border-gray-200 rounded-md p-4 text-gray-500 text-sm flex items-center">
                        <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        No addresses added
                    </div>
                ) : (
                    addresses.map(addr => (
                        <div key={addr.id} className="border p-4 rounded-md relative group">
                            <p className="font-bold">{addr.first_name} {addr.last_name}</p>
                            <p className="text-sm">{addr.company}</p>
                            <p className="text-sm">{addr.address_line_1}</p>
                            {addr.address_line_2 && <p className="text-sm">{addr.address_line_2}</p>}
                            <p className="text-sm">{addr.city}, {addr.state} {addr.postal_code}</p>
                            <p className="text-sm">{addr.country}</p>
                            <p className="text-sm mt-1">Tel: {addr.phone}</p>
                            
                            <div className="mt-2 flex gap-2">
                                <button
                                    onClick={() => deleteAddress(addr.id)}
                                    className="text-xs text-red-600 hover:text-red-800"
                                >
                                    Delete
                                </button>
                            </div>

                            {addr.is_default && <span className="absolute top-4 right-4 text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Default</span>}
                        </div>
                    ))
                )}
            </div>

            <Modal show={confirmingAddressAdd} onClose={closeModal}>
                <form onSubmit={saveAddress} className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-medium text-gray-900">Add address</h2>
                        <button type="button" onClick={closeModal} className="text-gray-400 hover:text-gray-500">
                            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <InputLabel value="Country/region" />
                            <select 
                                className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                value={data.country}
                                onChange={e => setData('country', e.target.value)}
                            >
                                <option value="Malaysia">Malaysia</option>
                                {/* <option value="Singapore">Singapore</option> */}
                            </select>
                        </div>

                        <div className="flex gap-4">
                            <div className="w-1/2">
                                <TextInput
                                    placeholder="First name"
                                    value={data.first_name}
                                    onChange={e => setData('first_name', e.target.value)}
                                    className="block w-full"
                                />
                                <InputError message={errors.first_name} className="mt-2" />
                            </div>
                            <div className="w-1/2">
                                <TextInput
                                    placeholder="Last name"
                                    value={data.last_name}
                                    onChange={e => setData('last_name', e.target.value)}
                                    className="block w-full"
                                />
                                <InputError message={errors.last_name} className="mt-2" />
                            </div>
                        </div>

                        <TextInput
                            placeholder="Company"
                            value={data.company}
                            onChange={e => setData('company', e.target.value)}
                            className="block w-full"
                        />

                        <TextInput
                            placeholder="Address"
                            value={data.address_line_1}
                            onChange={e => setData('address_line_1', e.target.value)}
                            className="block w-full"
                        />
                         <InputError message={errors.address_line_1} className="mt-2" />

                        <TextInput
                            placeholder="Apartment, suite, etc (optional)"
                            value={data.address_line_2}
                            onChange={e => setData('address_line_2', e.target.value)}
                            className="block w-full"
                        />

                        <div className="flex gap-4">
                            <div className="w-1/2">
                                <TextInput
                                    placeholder="Postcode"
                                    value={data.postal_code}
                                    onChange={e => setData('postal_code', e.target.value)}
                                    className="block w-full"
                                />
                                <InputError message={errors.postal_code} className="mt-2" />
                            </div>
                            <div className="w-1/2">
                                <TextInput
                                    placeholder="City"
                                    value={data.city}
                                    onChange={e => setData('city', e.target.value)}
                                    className="block w-full"
                                />
                                <InputError message={errors.city} className="mt-2" />
                            </div>
                        </div>

                        <div>
                             <select
                                className="block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm text-gray-700"
                                value={data.state}
                                onChange={e => setData('state', e.target.value)}
                             >
                                <option value="">State/territory</option>
                                <option value="Johor">Johor</option>
                                <option value="Kedah">Kedah</option>
                                <option value="Kelantan">Kelantan</option>
                                <option value="Kuala Lumpur">Kuala Lumpur</option>
                                <option value="Melaka">Melaka</option>
                                <option value="Negeri Sembilan">Negeri Sembilan</option>
                                <option value="Pahang">Pahang</option>
                                <option value="Penang">Penang</option>
                                <option value="Perak">Perak</option>
                                <option value="Perlis">Perlis</option>
                                <option value="Putrajaya">Putrajaya</option>
                                <option value="Sabah">Sabah</option>
                                <option value="Sarawak">Sarawak</option>
                                <option value="Selangor">Selangor</option>
                                <option value="Terengganu">Terengganu</option>
                                <option value="Labuan">Labuan</option>
                             </select>
                             <InputError message={errors.state} className="mt-2" />
                        </div>

                        <div className="flex items-center border rounded-md px-3 border-gray-300">
                             <img src="https://flagcdn.com/w20/my.png" alt="Malaysia" className="w-5 h-auto mr-2"/>
                             <span className="text-gray-500 mr-2">+60</span>
                             <input 
                                type="text"
                                className="border-0 focus:ring-0 w-full"
                                placeholder="Phone"
                                value={data.phone}
                                onChange={e => setData('phone', e.target.value)}
                             />
                        </div>
                        <InputError message={errors.phone} className="mt-2" />

                        <div className="block mt-4">
                            <label className="flex items-center">
                                <Checkbox
                                    name="is_default"
                                    checked={data.is_default}
                                    onChange={(e) => setData('is_default', e.target.checked)}
                                />
                                <span className="ms-2 text-sm text-gray-600">This is my default address</span>
                            </label>
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end gap-3">
                        <button 
                            type="button"
                            onClick={closeModal}
                            className="text-red-600 underline text-sm font-medium hover:text-red-800"
                        >
                            Cancel
                        </button>
                        <PrimaryButton className="bg-red-700 hover:bg-red-800" disabled={processing}>
                            Save
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
