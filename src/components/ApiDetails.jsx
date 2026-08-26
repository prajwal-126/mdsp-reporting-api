import { useState } from "react";
import { Copy, Check, ChevronDown } from "lucide-react";


/* ============================================================
   OPTIONS
============================================================ */

const DIMENSION_OPTIONS = [
    "campaign_name",
    "creative_type",
    "size_info",
    "ssp",
];

const METRIC_OPTIONS = [
    "clicks",
    "spend",
    "impressions",
    "appopencount",
    "ctr",
    "primary_event",
    "secondary_event",
];

const DATA_WINDOW_OPTIONS = [
    "daily",
    "weekly",
    "monthly",
];

const CAMPAIGN_TYPES = [
    { value: 1, label: "YouAppi" },
    { value: 2, label: "Jampp" },
    { value: 3, label: "CTV" },
    { value: 5, label: "Combined RT" },
];


/* ============================================================
   API DETAILS
============================================================ */

export default function ApiDetails({ apis, config }) {
    return (
        <div className="mx-auto max-w-[1200px] px-10 py-10">

            {apis.map((api) => (
                <ApiSection
                    key={api.id}
                    api={api}
                    config={config}
                />
            ))}

        </div>
    );
}


/* ============================================================
   API SECTION
============================================================ */

function ApiSection({ api, config }) {

    // const [requestBody, setRequestBody] = useState({
    //     ...(api.sampleRequest || {}),
    //     ...(api.path === "/api/v1/report/custom"
    //         ? {
    //             page: 1,
    //             limit: 50,
    //         }
    //         : {}),
    // });
    const [requestBody, setRequestBody] = useState({
        ...(api.sampleRequest || {}),

        // Start dropdowns empty
        dimension: [],
        metrics: [],
        data_window: "",
        campaign_type: [],

        ...(api.path === "/api/v1/report/custom"
            ? {
                page: 1,
                limit: 50,
            }
            : {}),
    });

    const [copied, setCopied] = useState(false);


    /* ==========================================================
       UPDATE FIELD
    ========================================================== */

    const updateField = (field, value) => {
        setRequestBody((prev) => ({
            ...prev,
            [field]: value,
        }));
    };


    /* ==========================================================
       GENERATE CURL
    ========================================================== */

    const generateCurl = () => {

        const body = {
            ...requestBody,

            // Page and limit are always fixed for Custom Report
            ...(api.path === "/api/v1/report/custom"
                ? {
                    page: 1,
                    limit: 50,
                }
                : {}),
        };

        const curl = [
            `curl --request ${api.method} '${config.host}${api.path}'`,
            `--header 'Content-Type: application/json'`,
        ];

        /*
         * Only APIs which require authentication
         * will receive the Authorization header.
         */
        if (api.authentication?.required) {

            const token = config.token || "<YOUR_TOKEN>";

            curl.push(
                `--header 'Authorization: Bearer ${token}'`
            );
        }

        curl.push(
            `--data '${JSON.stringify(body, null, 2)}'`
        );

        /*
         * Add "\" to every line except the last line.
         */
        return curl
            .map((line, index) =>
                index === curl.length - 1
                    ? line
                    : `${line} \\`
            )
            .join("\n");
    };


    const curl = generateCurl();


    /* ==========================================================
       COPY CURL
    ========================================================== */

    const copyCurl = async () => {

        await navigator.clipboard.writeText(curl);

        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        }, 2000);
    };


    return (
        <section
            id={`api-${api.id}`}
            className="mb-20 scroll-mt-6"
        >

            {/* ==================================================
                API HEADER
            ================================================== */}

            <div className="mb-8">

                <div className="mb-3 flex items-center gap-3">

                    <span className="rounded-md bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                        {api.method}
                    </span>

                    <code className="text-sm text-slate-600 dark:text-slate-400">
                        {api.path}
                    </code>

                </div>


                <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">
                    {api.name}
                </h1>


                <p className="mt-3 max-w-3xl text-[15px] leading-7 text-slate-600 dark:text-slate-400">
                    {api.description}
                </p>

            </div>


            {/* ==================================================
                AUTHENTICATION
            ================================================== */}

            {api.authentication?.required && (

                <div className="mb-8 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#171a20]">

                    <div className="flex items-center gap-3">

                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#20242b]">
                            🔐
                        </div>


                        <div>

                            <h3 className="font-semibold text-slate-900 dark:text-white">
                                Authentication required
                            </h3>

                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {api.authentication.description}
                            </p>

                        </div>

                    </div>


                    <div className="mt-4 rounded-lg bg-slate-100 px-4 py-3 font-mono text-sm text-slate-700 dark:bg-[#20242b] dark:text-slate-300">
                        Authorization: Bearer &lt;your-api-token&gt;
                    </div>

                </div>
            )}


            {/* ==================================================
                REQUEST PARAMETERS
            ================================================== */}

            <div className="mb-10">

                <h2 className="mb-4 text-xl font-medium text-slate-700 dark:text-slate-300">
                    Request parameters
                </h2>


                <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#15181e]">

                    <div className="space-y-6">

                        {api.bodyParams
                            .filter(
                                (param) =>
                                    param.field !== "page" &&
                                    param.field !== "limit" &&
                                    param.field !== "filter"
                            )
                            .map((param) => (

                                <RequestField
                                    key={param.field}
                                    param={param}
                                    value={requestBody[param.field]}
                                    onChange={(value) =>
                                        updateField(
                                            param.field,
                                            value
                                        )
                                    }
                                />

                            ))}

                    </div>

                </div>

            </div>


            {/* ==================================================
                GENERATED CURL
            ================================================== */}

            <div className="mb-10">

                <div className="mb-4 flex items-center justify-between">

                    <h2 className="text-xl font-medium text-slate-700 dark:text-slate-300">
                        Generated cURL
                    </h2>


                    <button
                        onClick={copyCurl}
                        className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#20242b]"
                    >

                        {copied ? (
                            <>
                                <Check size={16} />
                                Copied
                            </>
                        ) : (
                            <>
                                <Copy size={16} />
                                Copy
                            </>
                        )}

                    </button>

                </div>


                <div className="overflow-x-auto rounded-xl bg-[#111318] p-6 shadow-sm">

                    <pre className="whitespace-pre-wrap text-sm leading-6 text-slate-300">
                        <code>{curl}</code>
                    </pre>

                </div>

            </div>


            {/* ==================================================
                SUCCESS RESPONSE
            ================================================== */}

            {api.successResponses?.length > 0 && (

                <ResponseTable
                    title="Success response"
                    responses={api.successResponses}
                    type="success"
                />

            )}


            {/* ==================================================
                ERROR RESPONSE
            ================================================== */}

            {api.errorResponses?.length > 0 && (

                <ResponseTable
                    title="Error response"
                    responses={api.errorResponses}
                    type="error"
                />

            )}

        </section>
    );
}


/* ============================================================
   REQUEST FIELD
============================================================ */

function RequestField({
    param,
    value,
    onChange,
}) {

    const field = param.field;


    /* ==========================================================
       ADVERTISER ID
    ========================================================== */

    if (field === "adv_id") {

        return (
            <div>

                <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Advertiser ID
                </label>


                <input
                    type="text"
                    value={value ?? ""}
                    onChange={(e) =>
                        onChange(e.target.value)
                    }
                    placeholder="Enter advertiser id"
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-white dark:placeholder:text-slate-500"
                />


                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {param.description}
                </p>

            </div>
        );
    }


    /* ==========================================================
       DIMENSION
    ========================================================== */

    if (field === "dimension") {

        return (
            <MultiSelectDropdown
                label="Dimension"
                value={Array.isArray(value) ? value : []}
                options={DIMENSION_OPTIONS}
                onChange={onChange}
                description={param.description}
            />
        );
    }


    /* ==========================================================
       METRICS
    ========================================================== */

    if (field === "metrics") {

        return (
            <MultiSelectDropdown
                label="Metrics"
                value={Array.isArray(value) ? value : []}
                options={METRIC_OPTIONS}
                onChange={onChange}
                description={param.description}
            />
        );
    }


    /* ==========================================================
       DATA WINDOW
    ========================================================== */

    if (field === "data_window") {

        return (
            <div>

                <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Data window
                </label>


                <select
                    value={value ?? ""}
                    onChange={(e) =>
                        onChange(e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-white"
                >

                    <option value="" disabled>
                        Select data window
                    </option>

                    {DATA_WINDOW_OPTIONS.map((option) => (

                        <option
                            key={option}
                            value={option}
                        >
                            {option}
                        </option>

                    ))}

                </select>


                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {param.description}
                </p>

            </div>
        );
    }


    /* ==========================================================
       CAMPAIGN TYPE
    ========================================================== */

    if (field === "campaign_type") {

        return (
            <div>

                <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Campaign type
                </label>


                <select
                    value={
                        Array.isArray(value)
                            ? value[0] ?? ""
                            : value ?? ""
                    }
                    onChange={(e) => {

                        const selectedValue =
                            e.target.value;

                        onChange(
                            selectedValue === ""
                                ? []
                                : [Number(selectedValue)]
                        );

                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-white"
                >

                    <option value="" disabled>
                        Select campaign type
                    </option>

                    {CAMPAIGN_TYPES.map((type) => (

                        <option
                            key={type.value}
                            value={type.value}
                        >
                            {type.label}
                        </option>

                    ))}

                </select>


                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {param.description}
                </p>

            </div>
        );
    }


    /* ==========================================================
       PASSWORD
    ========================================================== */

    if (param.type === "password") {

        return (
            <div>

                <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {field}
                </label>


                <input
                    type="password"
                    value={value ?? ""}
                    onChange={(e) =>
                        onChange(e.target.value)
                    }
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-white dark:placeholder:text-slate-500"
                />


                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {param.description}
                </p>

            </div>
        );
    }


    /* ==========================================================
       ARRAY
    ========================================================== */

    if (param.type === "array") {

        return (
            <div>

                <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {field}
                </label>


                <input
                    type="text"
                    value={
                        Array.isArray(value)
                            ? value.join(", ")
                            : ""
                    }
                    onChange={(e) => {

                        const values = e.target.value
                            .split(",")
                            .map((item) => item.trim())
                            .filter(Boolean);

                        onChange(values);

                    }}
                    placeholder={`Enter ${field}`}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-white"
                />


                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {param.description}
                </p>

            </div>
        );
    }


    /* ==========================================================
       OBJECT
    ========================================================== */

    if (param.type === "object") {

        return (
            <div>

                <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {field}
                </label>


                <textarea
                    value={JSON.stringify(
                        value ?? {},
                        null,
                        2
                    )}
                    onChange={(e) => {

                        try {
                            onChange(
                                JSON.parse(e.target.value)
                            );
                        } catch {
                            // Wait until valid JSON
                        }

                    }}
                    rows={5}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 font-mono text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-white"
                />


                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {param.description}
                </p>

            </div>
        );
    }


    /* ==========================================================
       INTEGER
    ========================================================== */

    if (param.type === "integer") {

        return (
            <div>

                <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {field}
                </label>


                <input
                    type="number"
                    value={value ?? ""}
                    onChange={(e) =>
                        onChange(
                            e.target.value === ""
                                ? ""
                                : Number(e.target.value)
                        )
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-white"
                />


                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {param.description}
                </p>

            </div>
        );
    }


    /* ==========================================================
       DATE
    ========================================================== */

    if (
        field === "start_date" ||
        field === "end_date"
    ) {

        return (
            <div>

                <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {field === "start_date" ? "Start date" : "End date"}
                </label>


                <input
                    type="date"
                    value={value ?? ""}
                    onChange={(e) =>
                        onChange(e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-white"
                />


                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {param.description}
                </p>

            </div>
        );
    }


    /* ==========================================================
       EMAIL
    ========================================================== */

    if (field === "email") {

        return (
            <div>

                <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Email
                </label>


                <input
                    type="email"
                    value={value ?? ""}
                    onChange={(e) =>
                        onChange(e.target.value)
                    }
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-white dark:placeholder:text-slate-500"
                />


                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {param.description}
                </p>

            </div>
        );
    }


    /* ==========================================================
       DEFAULT STRING
    ========================================================== */

    return (
        <div>

            <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                {field}
            </label>


            <input
                type="text"
                value={value ?? ""}
                onChange={(e) =>
                    onChange(e.target.value)
                }
                placeholder={`Enter ${field}`}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-white"
            />


            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {param.description}
            </p>

        </div>
    );
}


/* ============================================================
   MULTI SELECT DROPDOWN
============================================================ */

function MultiSelectDropdown({
    label,
    value,
    options,
    onChange,
    description,
}) {

    const [open, setOpen] = useState(false);


    const toggleOption = (option) => {

        if (value.includes(option)) {

            onChange(
                value.filter(
                    (item) => item !== option
                )
            );

        } else {

            onChange([
                ...value,
                option,
            ]);

        }
    };


    return (
        <div>

            <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                {label}
            </label>


            <div className="relative">

                <button
                    type="button"
                    onClick={() =>
                        setOpen(!open)
                    }
                    className="flex w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-4 py-3 text-left text-sm dark:border-slate-700 dark:bg-[#1b1e24] dark:text-white"
                >

                    <span
                        className={
                            value.length
                                ? "text-slate-800 dark:text-white"
                                : "text-slate-400"
                        }
                    >

                        {value.length
                            ? value.join(", ")
                            : `Select ${label}`}

                    </span>


                    <ChevronDown
                        size={18}
                        className={`transition-transform ${open
                                ? "rotate-180"
                                : ""
                            }`}
                    />

                </button>


                {open && (

                    <div className="absolute z-20 mt-2 w-full rounded-lg border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-[#1b1e24]">

                        {options.map((option) => (

                            <label
                                key={option}
                                className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm hover:bg-slate-100 dark:hover:bg-[#252932]"
                            >

                                <input
                                    type="checkbox"
                                    checked={value.includes(
                                        option
                                    )}
                                    onChange={() =>
                                        toggleOption(
                                            option
                                        )
                                    }
                                    className="h-4 w-4"
                                />


                                <span className="text-slate-700 dark:text-slate-200">
                                    {option}
                                </span>

                            </label>

                        ))}

                    </div>

                )}

            </div>


            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {description}
            </p>

        </div>
    );
}


/* ============================================================
   RESPONSE TABLE
============================================================ */

function ResponseTable({
    title,
    responses,
    type,
}) {

    return (
        <div className="mb-10">

            <h2 className="mb-4 text-xl font-medium text-slate-700 dark:text-slate-300">
                {title}
            </h2>


            <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">

                <table className="w-full border-collapse text-left">

                    <thead>

                        <tr className="bg-slate-100 dark:bg-[#20242b]">

                            <th className="w-28 px-4 py-3 text-sm font-semibold">
                                Code
                            </th>

                            <th className="w-52 px-4 py-3 text-sm font-semibold">
                                Meaning
                            </th>

                            <th className="px-4 py-3 text-sm font-semibold">
                                Content
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {responses.map((response) => (

                            <tr
                                key={response.code}
                                className="border-t border-slate-200 dark:border-slate-800"
                            >

                                <td
                                    className={`px-4 py-3 font-semibold ${type === "success"
                                            ? "text-green-600 dark:text-green-400"
                                            : "text-red-600 dark:text-red-400"
                                        }`}
                                >
                                    {response.code}
                                </td>


                                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                                    {response.meaning}
                                </td>


                                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                                    {response.content}
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}