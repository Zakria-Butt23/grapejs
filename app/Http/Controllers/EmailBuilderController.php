<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class EmailBuilderController extends Controller
{
    public function builder()
    {
        return view('builder');
    }

    public function saveTemplate(Request $request)
    {
        $html = $request->html;
        $css = "<style>" . $request->css . "</style>";

        // Store final email HTML in storage
        file_put_contents(storage_path('app/email_template.html'), $css . $html);

        return response()->json(['status' => 'saved']);
    }

    public function sendTest()
    {
        $html = file_get_contents(storage_path('app/email_template.html'));

        // Use Mail::html() for sending raw HTML emails
        Mail::html($html, function ($message) {
            $message->to('email@example.com')
                    ->subject('GrapeJS Test Email');
        });

        return "Test Email Sent!";
    }
}
