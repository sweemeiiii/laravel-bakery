<?php

namespace Tests\Feature\Auth;

use App\Mail\LoginVerificationCode;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class LoginCodeTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_code_can_be_sent(): void
    {
        Mail::fake();
        $user = User::factory()->create();

        $response = $this->post('/login/send-code', [
            'email' => $user->email,
        ]);

        $response->assertSessionHas('status', 'code-sent');
        Mail::assertSent(LoginVerificationCode::class, function ($mail) use ($user) {
            return $mail->hasTo($user->email);
        });
    }

    public function test_user_can_verify_code_and_login(): void
    {
        $user = User::factory()->create();
        $code = 123456;
        
        Cache::put('login_code_' . $user->email, $code, now()->addMinutes(5));

        $response = $this->post('/login/verify-code', [
            'email' => $user->email,
            'code' => $code,
        ]);

        $this->assertAuthenticatedAs($user);
        $response->assertRedirect(route('dashboard', absolute: false));
    }

    public function test_invalid_code_fails_login(): void
    {
        $user = User::factory()->create();
        $code = 123456;
        
        Cache::put('login_code_' . $user->email, $code, now()->addMinutes(5));

        $response = $this->post('/login/verify-code', [
            'email' => $user->email,
            'code' => 999999, // Wrong code
        ]);

        $this->assertGuest();
        $response->assertSessionHasErrors('code');
    }
}
