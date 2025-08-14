import { ArrowDownLeft, RefreshCw, ArrowUp, ArrowDown } from "lucide-react";

export default function TotalKycStats({ data }: { data: any }) {
  const mockData = {
    totalKycs: 3456,
    newKyc: { count: 3000, change: 12 },
    modifiedKyc: { count: 456, change: -10, myKra: 400, interop: 56 },
  };
  const displayData = data || mockData;

  return (
    <div className="bg-gray-50 p-6  rounded-t-xl ">
      <p className="text-gray-500">Total KYCs</p>
      <p className="text-5xl font-bold text-gray-800 mb-6">{displayData.totalKycs.toLocaleString()}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-100">
        <div className="bg-white p-6 m-4 rounded-xl shadow-sm flex justify-between items-start">
          <div className="flex items-center">
            <div className="bg-blue-600 p-3 rounded-full mr-4">
              <ArrowDownLeft className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-gray-500">New KYC</p>
              <p className="text-3xl font-bold text-gray-800">{displayData.newKyc.count.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center text-sm font-semibold px-2 py-1 rounded-md bg-green-100 text-green-600">
            <ArrowUp className="h-4 w-4" />
            <span>{displayData.newKyc.change}%</span>
          </div>
        </div>
        <div className="p-6 flex justify-between items-start">
          <div className="flex items-center">
            <div className="bg-blue-600 p-3 rounded-full mr-4">
              <RefreshCw className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-gray-500">Modified KYC</p>
              <p className="text-3xl font-bold text-gray-800">{displayData.modifiedKyc.count.toLocaleString()}</p>
              <div className="mt-2 flex space-x-4 text-sm text-gray-500">
                <p>{displayData.modifiedKyc.myKra} My KRA</p>
                <p>{displayData.modifiedKyc.interop} Interop</p>
              </div>
            </div>
          </div>
          <div className="flex items-center text-sm font-semibold px-2 py-1 rounded-md bg-red-100 text-red-600">
            <ArrowDown className="h-4 w-4" />
            <span>{Math.abs(displayData.modifiedKyc.change)}%</span>
          </div>
        </div>

      </div>
    </div>
  );
}