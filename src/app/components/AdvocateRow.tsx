"use client";

import { Advocate } from "../../db/schema";

interface AdvocateRowProps {
  advocate: Advocate;
}

export default function AdvocateRow({ advocate }: AdvocateRowProps) {
  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        {advocate.firstName}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {advocate.lastName}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {advocate.city}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {advocate.degree}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">
        <div className="flex flex-wrap gap-1 max-w-xs">
          {advocate.specialties.map((specialty, idx) => (
            <span
              key={idx}
              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
            >
              {specialty}
            </span>
          ))}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {advocate.yearsOfExperience} years
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {advocate.phoneNumber}
      </td>
    </tr>
  );
}