import { useStoreContext } from "../../contextApi/ContextApi";
import { useNavigate } from 'react-router-dom';
import { LuExternalLink } from "react-icons/lu";
import { MdAdsClick } from "react-icons/md";
import { FaRegCalendarAlt } from "react-icons/fa";
import dayjs from 'dayjs';
import { IoCopy } from "react-icons/io5";
import { IoAnalyticsSharp } from "react-icons/io5";
import { useEffect, useState } from "react";
import {CopyToClipboard} from 'react-copy-to-clipboard';
import { MdDone } from "react-icons/md";
import { Hourglass } from 'react-loader-spinner';
import api from "../../api/api";
import Graph from "./Graph";

const ShortenedItem = ({ originalUrl, shortUrl, clickCount, createdDate }) => {
  const { token } = useStoreContext();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [analyticToggle, setAnalyticToggle] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState("");
  const [loader, setLoader] = useState(false);
  const [analyticsData, setAnalyticsData] = useState([]);

  const subDomain = import.meta.env.VITE_REACT_FRONT_END_URL.replace(
    /^https?:\/\//,
    ""
  );

  const analyticsHandler = (shortUrl) => {
    if (!analyticToggle) {
      setSelectedUrl(shortUrl);
    }
    setAnalyticToggle(!analyticToggle);
  }

  const fetchMyShortUrlAnalytics = async () => {
    setLoader(true);
    try {
      const { data } = await api.get(
        `/api/urls/analytics/${selectedUrl}?startDate=2025-12-01T00:00:00&endDate=2027-12-31T23:59:59`, {
          headers: {
            Accept: 'application/json',
            Authorization: 'Bearer ' + token
          }
        });
        setAnalyticsData(data);
        setSelectedUrl("");
        console.log(data);
    }
    catch (error) {
      console.log(error);
      navigate('/error');
    }
    finally {
      setLoader(false);
    }
  }

  useEffect(() => {
    if (selectedUrl) {
      fetchMyShortUrlAnalytics();
    }
  }, [selectedUrl]);
  return (
    <div className="bg-slate-100 my-5 px-6 pt-6 pb-5 rounded-md border border-dotted border-slate-600 shadow-xl">
      <div className="flex flex-col sm:flex-row justify-between items-center">
      <div>
      <a
        href={`${import.meta.env.VITE_REACT_FRONT_END_URL}/s/${shortUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link-color font-montserrat font-semibold flex items-center">
          {subDomain}/s/{shortUrl}&nbsp; <LuExternalLink />
      </a>
      <h3 className="text-slate-600">
        {originalUrl}
      </h3>
      <div className="flex gap-8 mt-8 mb-5 sm:mb-0">
        <div className="text-green-800 flex items-center">
          <MdAdsClick className="text-xl"/>&nbsp;&nbsp;
          {clickCount}&nbsp;
          {clickCount === 1 ? 'click' : 'clicks'}
        </div>
        <div className="flex text-slate-800 font-semibold items-center gap-2">
          <FaRegCalendarAlt className="text-xl" />
          {dayjs(createdDate).format('MMM DD, YYYY')}
        </div>
      </div>
      </div>
      <div>
        <CopyToClipboard text={`${import.meta.env.VITE_REACT_FRONT_END_URL + "/s/" + `${shortUrl}`}`}
          onCopy={() => setCopied(true)}>
          <button
            className="bg-[#AD526D] hover:bg-[#84364F] rounded-md px-5 py-2 text-white mr-2 cursor-pointer">
            {copied ? "Copied" : "Copy"}
            {copied 
            ? (
              <MdDone className="inline"/>
            ) : (
              <IoCopy className="inline" />
            )}
          </button>
        </CopyToClipboard>
        <button
          onClick={() => analyticsHandler(shortUrl)}
          className="text-white bg-[#98445F] hover:bg-[#84364F] px-5 py-2 rounded-md cursor-pointer">
            Analytics&nbsp;
          <IoAnalyticsSharp className="inline" />
        </button>
      </div>
      </div>
      <div className={`${analyticToggle ? "flex flex-col" : "hidden"} overflow-hidden`}>
        {loader ? (
          <div className="flex justify-center items-center h-50">
            <div className="flex flex-col items-center">
              <Hourglass
              visible={true}
              height="50"
              width="50"
              ariaLabel="hourglass-loading"
              wrapperStyle={{}}
              wrapperClass="mb-4"
              colors={['#306cce', '#72a1ed']}
              />
              <p>Please Wait...</p>
            </div>
          </div>
        ) : (
          <div>
            <hr className="my-4 text-slate-300 w-full" />
            <div className="h-100 relative">
              {analyticsData.length === 0 && (
                <div className="absolute top-40 left-145">
                  <h1 className="font-semibold font-serif text-3xl">
                    No Clicks Yet
                  </h1>
                </div>
              )}
              <Graph graphData={analyticsData}></Graph>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ShortenedItem