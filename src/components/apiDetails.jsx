import { useMemo, useState } from "react";
import { reportApiDefinitions } from "../data/apiDefinitions.js";


const CAMPAIGN_TYPES = [
    { value: 1, label: "Campaign Type 1" },
    { value: 2, label: "Campaign Type 2" },
    { value: 3, label: "Campaign Type 3" },
    { value: 4, label: "Campaign Type 4" },
    { value: 5, label: "Campaign Type 5" },
];


const DATA_WINDOWS = [
    "daily",
    "weekly",
    "monthly",
];


const DIMENSIONS = [
    "campaign_name",
    "creative_type",
    "size_info",
    "ssp",
];


const METRICS = [
    "clicks",
    "spend",
    "impressions",
    "appopencount",
    "ctr",
    "primary_event",
    "secondary_event",
];


const FILTERS = [
    {
        value: "none",
        label: "No Filter",
    },
    {
        value: "campaign_name",
        label: "Campaign Name",
    },
    {
        value: "creative_type",
        label: "Creative Type",
    },
];


function SelectField({
    label,
    value,
    onChange,
    children,
}) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                {label}
            </label>

            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-[#171a20] dark:text-slate-200"
            >
                {children}
            </select>
        </div>
    );
}


function MultiSelectField({
    label,
    values,
    options,
    onChange,
}) {
    const [open, setOpen] = useState(false);

    const toggleValue = (value) => {

        if (values.includes(value)) {

            onChange(
                values.filter((item) => item !== value)
            );

        } else {

            onChange([
                ...values,
                value,
            ]);

        }
    };


    return (
        <div className="relative">

            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                {label}
            </label>

            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="flex min-h-11 w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-left text-sm text-slate-800 dark:border-slate-700 dark:bg-[#171a20] dark:text-slate-200"
            >

                <span className="truncate">

                    {values.length === 0
                        ? `Select ${label.toLowerCase()}`
                        : values.join(", ")}

                </span>

                <span className="ml-2 text-slate-400">
                    ▼
                </span>

            </button>


            {open && (

                <div className="absolute left-0 right-0 top-full z-20 mt-1 max-h-60 overflow-y-auto rounded-lg border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-[#171a20]">

                    {options.map((option) => {

                        const checked =
                            values.includes(option);

                        return (
                            <label
                                key={option}
                                className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
                            >

                                <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleValue(option)}
                                    className="h-4 w-4"
                                />

                                <span className="text-slate-700 dark:text-slate-300">
                                    {option}
                                </span>

                            </label>
                        );

                    })}

                </div>

            )}

        </div>
    );
}


function InputField({
    label,
    value,
    onChange,
    type = "text",
    placeholder,
}) {
    return (
        <div>

            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                {label}
            </label>

            <input
                type={type}
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-[#171a20] dark:text-slate-200"
            />

        </div>
    );
}


function generateCurl({
    host,
    token,
    body,
}) {

    const url =
        `${host}${"/api/v1/report/custom"}`;


    const bodyString =
        JSON.stringify(body);


    return `curl --request POST \\
  --url '${url}' \\
  --header 'Authorization: Bearer ${token || "YOUR_TOKEN"}' \\
  --header 'Content-Type: application/json' \\
  --body '${bodyString}'`;
}


export default function ApiDetails({
    apis,
    config,
}) {

    /*
     * Request body state
     */

    const [advId, setAdvId] = useState("");

    const [campaignType, setCampaignType] =
        useState("2");

    const [startDate, setStartDate] =
        useState("2026-07-01");

    const [endDate, setEndDate] =
        useState("2026-07-30");

    const [dataWindow, setDataWindow] =
        useState("weekly");

    const [dimensions, setDimensions] =
        useState([
            "campaign_name",
            "creative_type",
            "size_info",
            "ssp",
        ]);

    const [metrics, setMetrics] =
        useState([
            "clicks",
            "spend",
            "impressions",
            "appopencount",
            "ctr",
            "primary_event",
            "secondary_event",
        ]);

    const [page, setPage] =
        useState("1");

    const [limit, setLimit] =
        useState("50");

    const [filter, setFilter] =
        useState("none");


    /*
     * Construct request body
     */

    const requestBody = useMemo(() => {

        return {
            adv_id: advId,

            campaign_type: [
                Number(campaignType),
            ],

            start_date: startDate,

            end_date: endDate,

            data_window: dataWindow,

            dimension: dimensions,

            metrics: metrics,

            page: Number(page),

            limit: Number(limit),

            filter:
                filter === "none"
                    ? {}
                    : {
                        field: filter,
                    },
        };

    }, [
        advId,
        campaignType,
        startDate,
        endDate,
        dataWindow,
        dimensions,
        metrics,
        page,
        limit,
        filter,
    ]);


    /*
     * Generate cURL dynamically
     */

    const curl = useMemo(() => {

        return generateCurl({
            host: config.host,
            token: config.token,
            body: requestBody,
        });

    }, [
        config.host,
        config.token,
        requestBody,
    ]);


    return (
        <main className="min-w-0">

            <div className="mx-auto w-full max-w-6xl">

                {apis.map((api) => (

                    <section
                        key={api.id}
                        id={`api-${api.id}`}
                        className="border-b border-slate-200 px-12 py-10 dark:border-slate-800"
                    >

                        {/* Endpoint heading */}

                        <div className="mb-8">

                            <div className="mb-4 flex items-center gap-3">

                                <span className="rounded-md bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-700">
                                    POST
                                </span>

                                <code className="text-sm text-slate-600 dark:text-slate-400">
                                    {api.path}
                                </code>

                            </div>

                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                                {api.name}
                            </h1>

                            <p className="mt-2 text-base text-slate-500 dark:text-slate-400">
                                {api.description}
                            </p>

                        </div>


                        {/* REQUEST */}

                        <div className="mb-12">

                            <h2 className="mb-5 text-xl font-semibold text-slate-900 dark:text-white">
                                Request
                            </h2>


                            <div className="grid grid-cols-2 gap-5">

                                <InputField
                                    label="adv_id"
                                    value={advId}
                                    onChange={setAdvId}
                                    placeholder="Enter advertiser ID"
                                />


                                <SelectField
                                    label="campaign_type"
                                    value={campaignType}
                                    onChange={setCampaignType}
                                >

                                    {CAMPAIGN_TYPES.map((item) => (
                                        <option
                                            key={item.value}
                                            value={item.value}
                                        >
                                            {item.value}
                                        </option>
                                    ))}

                                </SelectField>


                                <InputField
                                    label="start_date"
                                    value={startDate}
                                    onChange={setStartDate}
                                    type="date"
                                />


                                <InputField
                                    label="end_date"
                                    value={endDate}
                                    onChange={setEndDate}
                                    type="date"
                                />


                                <SelectField
                                    label="data_window"
                                    value={dataWindow}
                                    onChange={setDataWindow}
                                >

                                    {DATA_WINDOWS.map((item) => (
                                        <option
                                            key={item}
                                            value={item}
                                        >
                                            {item}
                                        </option>
                                    ))}

                                </SelectField>


                                <InputField
                                    label="page"
                                    value={page}
                                    onChange={setPage}
                                    type="number"
                                />


                                <InputField
                                    label="limit"
                                    value={limit}
                                    onChange={setLimit}
                                    type="number"
                                />


                                <SelectField
                                    label="filter"
                                    value={filter}
                                    onChange={setFilter}
                                >

                                    {FILTERS.map((item) => (
                                        <option
                                            key={item.value}
                                            value={item.value}
                                        >
                                            {item.label}
                                        </option>
                                    ))}

                                </SelectField>

                            </div>


                            {/* Dimensions */}

                            <div className="mt-5">

                                <MultiSelectField
                                    label="Dimensions"
                                    values={dimensions}
                                    options={DIMENSIONS}
                                    onChange={setDimensions}
                                />

                            </div>


                            {/* Metrics */}

                            <div className="mt-5">

                                <MultiSelectField
                                    label="Metrics"
                                    values={metrics}
                                    options={METRICS}
                                    onChange={setMetrics}
                                />

                            </div>

                        </div>


                        {/* GENERATED CURL */}

                        <div className="mb-12">

                            <h2 className="mb-5 text-xl font-semibold text-slate-900 dark:text-white">
                                Generated cURL
                            </h2>

                            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#050811]">

                                <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">

                                    <span className="text-xs font-medium text-slate-400">
                                        cURL
                                    </span>

                                    <button
                                        onClick={() =>
                                            navigator.clipboard.writeText(curl)
                                        }
                                        className="text-xs text-slate-400 transition hover:text-white"
                                    >
                                        Copy
                                    </button>

                                </div>


                                <pre className="overflow-x-auto whitespace-pre-wrap p-6 text-sm leading-7 text-slate-200">
                                    {curl}
                                </pre>

                            </div>

                        </div>


                        {/* GENERATED JSON */}



                        {/* FIELD DEFINITIONS */}

                        <div className="mt-12">

                            <h2 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">
                                Field Definitions
                            </h2>

                            <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
                                Description of the fields available in the request body.
                            </p>


                            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">

                                <div className="divide-y divide-slate-200 dark:divide-slate-800">

                                    {Object.entries(reportApiDefinitions).map(
                                        ([field, definition]) => (

                                            <div
                                                key={field}
                                                className="grid grid-cols-[180px_1fr] gap-6 px-6 py-5"
                                            >

                                                {/* Field name */}

                                                <div>

                                                    <code className="rounded-md bg-slate-100 px-2 py-1 text-sm font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                                                        {field}
                                                    </code>

                                                </div>


                                                {/* Definition */}

                                                <div>

                                                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                                                        {definition.label}
                                                    </p>

                                                    <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                                                        {definition.description}
                                                    </p>

                                                </div>

                                            </div>

                                        )
                                    )}

                                </div>

                            </div>

                        </div>

                        <div>

                            <h2 className="mb-5 text-xl font-semibold text-slate-900 dark:text-white">
                                Request Body
                            </h2>

                            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">

                                <pre className="overflow-x-auto bg-slate-50 p-6 text-sm leading-7 text-slate-700 dark:bg-[#171a20] dark:text-slate-300">
                                    {JSON.stringify(
                                        requestBody,
                                        null,
                                        2
                                    )}
                                </pre>

                            </div>

                        </div>

                    </section>

                ))}

            </div>

        </main>
    );
}