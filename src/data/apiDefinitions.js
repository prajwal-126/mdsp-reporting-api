export const apiConfig = {
  host: "https://uplatform.mdsp.co",
  version: "v1",
};

export const reportApiDefinitions = {
  adv_id: {
    label: "Advertiser ID",
    description:
      "Unique identifier of the advertiser for which the report data needs to be retrieved.",
  },

  campaign_type: {
    label: "Campaign Type",
    description:
      "Specifies the type of campaign to include in the report.",
  },

  start_date: {
    label: "Start Date",
    description:
      "The starting date of the reporting period. The date is inclusive.",
  },

  end_date: {
    label: "End Date",
    description:
      "The ending date of the reporting period. The date is inclusive.",
  },

  data_window: {
    label: "Data Window",
    description:
      "Defines the time period used to group or aggregate the reporting data.",
  },

  dimension: {
    label: "Dimensions",
    description:
      "Defines how the report data should be grouped. Multiple dimensions can be selected.",
  },

  metrics: {
    label: "Metrics",
    description:
      "Defines the performance metrics that should be returned in the report. Multiple metrics can be selected.",
  },

  page: {
    label: "Page",
    description:
      "Specifies the page number of the results to retrieve. The default value is 1.",
  },

  limit: {
    label: "Limit",
    description:
      "Specifies the maximum number of records returned in a single response. The default value is 50.",
  },

  filter: {
    label: "Filter",
    description:
      "Optional filters that can be applied to restrict the report results.",
  },
};