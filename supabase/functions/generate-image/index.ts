import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import Replicate from "replicate";

const replicate = new Replicate({
  auth: "REDACTED_SECRET",
});

Deno.serve(async (req) => {
  // This is needed if you're planning to invoke your function from a browser.
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  }

  // Handle preflight requests for CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const { prompt } = await req.json();

  const output = await replicate.run(
    "bytedance/seedream-3:c2a75dec3685b678e75e423710543470a5c14d11d642b843cf5b90a1325499f9",
    {
      input: {
        prompt,
      },
    }
  );

  return new Response(JSON.stringify({ output }), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
