const EDRONE_APP_ID = process.env.NEXT_PUBLIC_EDRONE_APP_ID ?? "YOUR_EDRONE_APP_ID"

const EDRONE_SCRIPT_URL = "https://d3bo67muzbfgtl.cloudfront.net/edrone_2_0.js"

const ThirdPartyScripts = () => {
  return (
    <script async src={`${EDRONE_SCRIPT_URL}?app_id=${EDRONE_APP_ID}`} />
  )
}

export default ThirdPartyScripts
