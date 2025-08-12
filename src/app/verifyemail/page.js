import VerifyEmail from "@/components/VerifyEmailContainer/VerifyEmail"

const page = ({searchParams }) => {

    const queryToken = searchParams.token;

    return (
        <>
        {!!queryToken && 
            <VerifyEmail queryToken={queryToken}/>
        }
        </>
    )
}

export default page