import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Login({ status, canResetPassword }) {
    const [step, setStep] = useState(1);
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        code: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        if (step === 1) {
            post(route('login.send-code'), {
                onSuccess: () => setStep(2),
            });
        } else {
            post(route('login.verify-code'), {
                onFinish: () => reset('code'),
            });
        }
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600">
                    {status}
                </div>
            )}

            <form onSubmit={submit}>
                {step === 1 && (
                    <div>
                        <InputLabel htmlFor="email" value="Email" />

                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="mt-1 block w-full"
                            autoComplete="username"
                            isFocused={true}
                            onChange={(e) => setData('email', e.target.value)}
                        />

                        <InputError message={errors.email} className="mt-2" />
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <div className="mb-4 text-sm text-gray-600">
                            We've sent a verification code to {data.email}.
                        </div>

                        <div className="mt-4">
                            <InputLabel htmlFor="code" value="Verification Code" />

                            <TextInput
                                id="code"
                                type="text"
                                name="code"
                                value={data.code}
                                className="mt-1 block w-full"
                                isFocused={true}
                                onChange={(e) => setData('code', e.target.value)}
                            />

                            <InputError message={errors.code} className="mt-2" />
                        </div>

                        <div className="mt-2">
                            <button 
                                type="button" 
                                onClick={() => setStep(1)}
                                className="text-sm text-gray-600 underline hover:text-gray-900"
                            >
                                Use a different email
                            </button>
                        </div>
                    </div>
                )}

                <div className="mt-4 block">
                    <label className="flex items-center">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData('remember', e.target.checked)
                            }
                        />
                        <span className="ms-2 text-sm text-gray-600">
                            Remember me
                        </span>
                    </label>
                </div>

                <div className="mt-4 flex items-center justify-end">
                    <PrimaryButton className="ms-4" disabled={processing}>
                        {step === 1 ? 'Continue' : 'Log in'}
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
