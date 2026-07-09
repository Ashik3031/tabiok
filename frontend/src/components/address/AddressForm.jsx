import { sanitizePhoneInput, validateAddress } from "../../utils/validators";

const STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
];

export default function AddressForm({
  title,
  values,
  setValues,
  errors,
  setErrors,
  onSubmit,
  onCancel,
  submitLabel = "Save",
}) {
  const setField = (key, val) => setValues((prev) => ({ ...prev, [key]: val }));

  const handleBlur = () => setErrors(validateAddress(values));

  const handlePincodeChange = async (e) => {
    const pin = e.target.value;
    setField("postalCode", pin);

    if (pin.length === 6 && /^\d{6}$/.test(pin)) {
      try {
        const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
        const data = await response.json();
        
        if (data && data[0] && data[0].Status === "Success" && data[0].PostOffice && data[0].PostOffice.length > 0) {
          const postOffice = data[0].PostOffice[0];
          setValues((prev) => ({
            ...prev,
            city: postOffice.District || prev.city,
            state: postOffice.State || prev.state,
          }));
        }
      } catch (error) {
        console.error("Error fetching pincode details:", error);
      }
    }
  };

  return (
    <div className="bg-gray-50 rounded-lg p-6">
      {title ? <h3 className="text-xl font-medium mb-4">{title}</h3> : null}

      {/* Label */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
        <input
          type="text"
          value={String(values.label ?? "")}
          onChange={(e) => setField("label", e.target.value)}
          onBlur={handleBlur}
          className={`w-full px-4 py-2 border rounded-lg ${
            errors.label ? "border-red-400" : "border-gray-300"
          }`}
          placeholder="Home / Office"
        />
        {errors.label && <p className="text-red-600 text-sm mt-1">{errors.label}</p>}
      </div>

      {/* Full Name */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
        <input
          type="text"
          value={String(values.fullName ?? "")}
          onChange={(e) => setField("fullName", e.target.value)}
          onBlur={handleBlur}
          className={`w-full px-4 py-2 border rounded-lg ${
            errors.fullName ? "border-red-400" : "border-gray-300"
          }`}
          placeholder="Receiver name"
        />
        {errors.fullName && <p className="text-red-600 text-sm mt-1">{errors.fullName}</p>}
      </div>

      {/* Email */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input
          type="email"
          value={String(values.email ?? "")}
          onChange={(e) => setField("email", e.target.value)}
          onBlur={handleBlur}
          className={`w-full px-4 py-2 border rounded-lg ${
            errors.email ? "border-red-400" : "border-gray-300"
          }`}
          placeholder="example@email.com"
        />
        {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
      </div>

      {/* Phone */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
        <input
          type="tel"
          inputMode="tel"
          value={String(values.phone ?? "")}
          onChange={(e) => setField("phone", sanitizePhoneInput(e.target.value))}
          onBlur={handleBlur}
          className={`w-full px-4 py-2 border rounded-lg ${
            errors.phone ? "border-red-400" : "border-gray-300"
          }`}
          placeholder="e.g. 9876543210 or +919876543210"
        />
        {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
      </div>



      {/* Flat & Colony */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Flat / House no. / Building</label>
          <input
            type="text"
            value={String(values.unitNumber ?? "")}
            onChange={(e) => setField("unitNumber", e.target.value)}
            onBlur={handleBlur}
            className={`w-full px-4 py-2 border rounded-lg ${
              errors.unitNumber ? "border-red-400" : "border-gray-300"
            }`}
            placeholder="Flat, House no., Building, Company"
          />
          {errors.unitNumber && <p className="text-red-600 text-sm mt-1">{errors.unitNumber}</p>}
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">City / Street / Sector</label>
          <input
            type="text"
            value={String(values.buildingName ?? "")}
            onChange={(e) => setField("buildingName", e.target.value)}
            onBlur={handleBlur}
            className={`w-full px-4 py-2 border rounded-lg ${
              errors.buildingName ? "border-red-400" : "border-gray-300"
            }`}
            placeholder="City, Street, Sector, Village"
          />
          {errors.buildingName && <p className="text-red-600 text-sm mt-1">{errors.buildingName}</p>}
        </div>
      </div>



      {/* City / District & State */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
          <input
            type="text"
            value={String(values.city ?? "")}
            onChange={(e) => setField("city", e.target.value)}
            onBlur={handleBlur}
            className={`w-full px-4 py-2 border rounded-lg ${
              errors.city ? "border-red-400" : "border-gray-300"
            }`}
            placeholder="e.g. Ernakulam, Malappuram"
          />
          {errors.city && <p className="text-red-600 text-sm mt-1">{errors.city}</p>}
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
          <select
            value={String(values.state ?? "")}
            onChange={(e) => setField("state", e.target.value)}
            onBlur={handleBlur}
            className={`w-full px-4 py-2 border rounded-lg bg-white ${
              errors.state ? "border-red-400" : "border-gray-300"
            }`}
          >
            <option value="">Select State</option>
            {STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.state && <p className="text-red-600 text-sm mt-1">{errors.state}</p>}
        </div>
      </div>

      {/* Pincode */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
        <input
          type="text"
          value={String(values.postalCode ?? "")}
          onChange={handlePincodeChange}
          onBlur={handleBlur}
          className={`w-full px-4 py-2 border rounded-lg ${
            errors.postalCode ? "border-red-400" : "border-gray-300"
          }`}
          placeholder="e.g. 682001"
          maxLength={6}
        />
        {errors.postalCode && <p className="text-red-600 text-sm mt-1">{errors.postalCode}</p>}
      </div>

      {/* Landmark */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">Landmark</label>
        <input
          type="text"
          value={String(values.area ?? "")}
          onChange={(e) => setField("area", e.target.value)}
          onBlur={handleBlur}
          className={`w-full px-4 py-2 border rounded-lg ${
            errors.area ? "border-red-400" : "border-gray-300"
          }`}
          placeholder="e.g. Near Metro Station, Locality"
        />
        {errors.area && <p className="text-red-600 text-sm mt-1">{errors.area}</p>}
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onSubmit}
          className="flex-1 bg-black hover:bg-gray-700 text-white py-2 rounded-md font-semibold"
        >
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-md font-semibold"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
