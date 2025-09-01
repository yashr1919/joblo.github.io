import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CompaniesTable = () => {
  const { companies, searchCompanyByText } = useSelector((store) => store.company);
  const [filterCompany, setFilterCompany] = useState(companies);
  const navigate = useNavigate();
  useEffect(()=>{
    const filteredCompany = companies.length >= 0 && companies.filter((company)=>{
        if(!searchCompanyByText){
            return true
        };
        return company?.name?.toLowerCase().includes(searchCompanyByText.toLowerCase());
    });
    setFilterCompany(filteredCompany);
  }, [companies, searchCompanyByText])
  return (
    <div className="rounded-xl border border-gray-200 overflow-hidden shadow-sm mt-6">
      <Table className="w-full border-separate border-spacing-y-2">
        <TableCaption className="text-gray-500 text-sm mt-4">
          A list of your recent registered companies
        </TableCaption>
        <TableHeader className="bg-gray-100">
          <TableRow>
            <TableHead className="text-gray-600">Logo</TableHead>
            <TableHead className="text-gray-600">Name</TableHead>
            <TableHead className="text-gray-600">Date</TableHead>
            <TableHead className="text-gray-600 ">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {companies?.length <= 0 ? (
            <span>You haven't registered any company yet !</span>
          ) : (
            <>
              {filterCompany?.map((company) => (
                <tr>
                    <TableCell>
                      <Avatar>
                        <AvatarImage src={company.logo} />
                      </Avatar>
                    </TableCell>
                    <TableCell>{company.name}</TableCell>
                    <TableCell>{company.createdAt.split("T"[0])}</TableCell>
                    <TableCell className="cursor-pointer">
                      <Popover>
                        <PopoverTrigger>
                          <MoreHorizontal />
                        </PopoverTrigger>
                        <PopoverContent className="w-32 p-2">
                          <div onClick={()=>navigate(`/admin/companies/${company._id}`)} className="flex items-center gap-2 w-full rounded-md px-2 py-1.5 text-sm hover:bg-gray-100 cursor-pointer">
                            <Edit2 className="w-4 h-4" />
                            <span>Edit</span>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </TableCell>
                </tr>
              ))}
            </>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default CompaniesTable;