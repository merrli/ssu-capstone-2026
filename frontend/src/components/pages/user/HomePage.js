import React from "react";
import Card from 'react-bootstrap/Card';
import getUserInfo from "../../../utilities/decodeJwt";


export default function HomePage({user}) {
    return (
    <div className="border rounded-xl shadow-md p-4 w-full max-w-sm bg-white">
      <h2 className="text-xl font-semibold">
        {user.first_name} {user.last_name}
      </h2>

      <p className="text-gray-500">@{user.username}</p>

      <div className="mt-2 text-sm">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Year:</strong> {user.school_year}</p>
        <p><strong>Gender:</strong> {user.gender}</p>
      </div>

      <p className="mt-3 text-gray-700">{user.bio}</p>

      {user.preferences && (
        <div className="mt-3 text-sm">
          <h3 className="font-semibold">Preferences</h3>
          <p>Smoking: {user.preferences.smoking ? "Yes" : "No"}</p>
          <p>Sleep: {user.preferences.sleepTime}</p>
          <p>Noise Tolerance: {user.preferences.noiseTolerance}/5</p>
          <p>
            Pets: {user.preferences.pets?.length > 0
              ? user.preferences.pets.join(", ")
              : "None"}
          </p>
          <p>Guests Allowed: {user.preferences.guestsOk ? "Yes" : "No"}</p>
        </div>
      )}
    </div>
  );
}