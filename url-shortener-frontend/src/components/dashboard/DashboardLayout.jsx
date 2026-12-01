import Graph from './Graph'
import { useNavigate } from 'react-router-dom';
import { useStoreContext } from '../../contextApi/ContextApi';
import { useFetchMyShortUrls, useFetchTotalClicks } from '../../hooks/useQuery';
import { useEffect, useState } from 'react';
import { FaLink } from 'react-icons/fa';
import { RotatingLines } from 'react-loader-spinner';
import ShortenPopup from './ShortenPopup';
import ShortUrlList from './ShortUrlList';

function DashboardLayout() {
  const { token } = useStoreContext();
  const [shortenPopup, setShortenPopup] = useState(false);
  const navigate = useNavigate();

  const { isLoading, data: shortUrls = [], refetch } = useFetchMyShortUrls(token);
  const { isLoading: loader, data: totalClicks = [], isError } = useFetchTotalClicks(token);

  useEffect(() => {
    if (isError) {
      navigate('/error');
    }
  }, [isError, navigate]);

  return (
    <div className="lg:px-14 sm:px-8 px-4 min-h-[calc(100vh-64px)]">
      {loader ? (
        <div className='flex min-h-[calc(100vh-64px)] justify-center'>
          <div className='flex flex-col justify-center items-center'>
            <RotatingLines
              visible={true}
              height="70"
              width="70"
              color="green"
              strokeWidth="5"
              animationDuration="0.75"
              ariaLabel="rotating-lines-loading"
              wrapperStyle={{}}
              wrapperClass=""
            />
            <p>Please Wait..</p>
          </div>
        </div>
      ) : (
      <div className="lg:w-[90%] w-full mx-auto py-16">
        <div className='relative h-96'>
          {totalClicks.length === 0 && (
            <div className="absolute flex flex-col  justify-center sm:items-center items-end  w-full left-0 top-0 bottom-0 right-0 m-auto">
              <h1 className=" text-slate-800 font-serif sm:text-2xl text-[18px] font-bold mb-1">
                No Data For This Time Period
              </h1>
            </div>
          )}
          <Graph graphData={totalClicks}></Graph>
        </div>
        <div className='sm:text-end text-center'>
          <button 
            className='bg-custom-gradient text-white rounded-md px-3 py-2 cursor-pointer'
            onClick={() => setShortenPopup(true)}
            >
              Shorten a new URL
          </button>
        </div>
      </div>
      )}
      <ShortenPopup
        open={shortenPopup}
        setOpen={setShortenPopup}
        refetch={refetch}
      />
      <div>
        {!isLoading && shortUrls?.length === 0 ? (
          <div className='flex justify-center'>
            <div className='shadow-md px-8 py-6 mb-10 font-montserrat font-semibold rounded-md text-center'>
              <h3>
              You have not created any short link yet!&nbsp; <FaLink className='inline text-blue-500' />
              </h3>
            </div>
          </div>
        ) : (
          <div>
            <ShortUrlList data={shortUrls}></ShortUrlList>
          </div>
        )
      }
      </div>
    </div>
  )
}

export default DashboardLayout