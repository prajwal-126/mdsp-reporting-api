export const initialApis = [
  /* ============================================================
     LOGIN API
  ============================================================ */

  {
    id: 1,
    category: "AUTHENTICATION",
    name: "User Login",
    method: "POST",
    path: "/api/v1/user/auth",

    description:
      "Authenticate a user using their email address and password and generate an access token.",

    authentication: {
      required: false,
      type: "None",
      description:
        "Authentication is not required for this endpoint.",
    },

    bodyParams: [
      {
        field: "email",
        scope: "required",
        type: "string",
        description: "Email address of the user.",
      },
      {
        field: "password",
        scope: "required",
        type: "password",
        description: "Password of the user.",
      },
    ],

    successResponses: [
      {
        code: 200,
        meaning: "Success",
        content:
          "User authenticated successfully and an access token was generated.",
      },
    ],

    errorResponses: [
      {
        code: 401,
        meaning: "Unauthorized",
        content:
          "Invalid email or password.",
      },
    ],

    sampleRequest: {
      email: "",
      password: "",
    },
  },


  /* ============================================================
     CUSTOM REPORT API
  ============================================================ */

  {
    id: 2,
    category: "REPORTING",
    name: "Custom Report",
    method: "POST",
    path: "/api/v1/report/custom",

    description:
      "Generate a custom reporting report using the selected advertiser, reporting period, dimensions, metrics, and filters.",

    authentication: {
      required: true,
      type: "Bearer Token",
      description:
        "A valid API token must be provided in the Authorization header.",
    },

    bodyParams: [
      {
        field: "adv_id",
        scope: "required",
        type: "string",
        description:
          "Unique identifier of the advertiser.",
      },
      {
        field: "campaign_type",
        scope: "required",
        type: "array",
        description:
          "Campaign type identifiers to include in the report.",
      },
      {
        field: "start_date",
        scope: "required",
        type: "string",
        description:
          "Start date of the reporting period in YYYY-MM-DD format.",
      },
      {
        field: "end_date",
        scope: "required",
        type: "string",
        description:
          "End date of the reporting period in YYYY-MM-DD format.",
      },
      {
        field: "data_window",
        scope: "required",
        type: "string",
        description:
          "Time interval used to group the reporting data.",
      },
      {
        field: "dimension",
        scope: "required",
        type: "array",
        description:
          "Dimensions used to group the reporting data.",
      },
      {
        field: "metrics",
        scope: "required",
        type: "array",
        description:
          "Metrics to be included in the reporting response.",
      },
      {
        field: "page",
        scope: "required",
        type: "integer",
        description:
          "Page number of the results to return. Default is 1.",
      },
      {
        field: "limit",
        scope: "required",
        type: "integer",
        description:
          "Maximum number of records to return per page. Default is 50.",
      },
      {
        field: "filter",
        scope: "optional",
        type: "object",
        description:
          "Additional filters to apply to the reporting data.",
      },
    ],

    successResponses: [
      {
        code: 200,
        meaning: "Success",
        content:
          "The reporting data was successfully generated and returned.",
      },
    ],

    errorResponses: [
      {
        code: 400,
        meaning: "Bad Request",
        content:
          "The request contains invalid or missing parameters.",
      },
      {
        code: 401,
        meaning: "Unauthorized",
        content:
          "The provided authentication token is missing or invalid.",
      },
      {
        code: 403,
        meaning: "Forbidden",
        content:
          "The authenticated user does not have permission to access this resource.",
      },
      {
        code: 500,
        meaning: "Internal Server Error",
        content:
          "An unexpected error occurred while processing the request.",
      },
    ],

    sampleRequest: {
      adv_id: "",
      campaign_type: [2],
      start_date: "2026-07-01",
      end_date: "2026-07-30",
      data_window: "weekly",

      dimension: [
        "campaign_name",
        "creative_type",
        "size_info",
        "ssp",
      ],

      metrics: [
        "clicks",
        "spend",
        "impressions",
        "appopencount",
        "ctr",
        "primary_event",
        "secondary_event",
      ],

      page: 1,
      limit: 50,
      filter: {},
    },
  },
];