// Weather types
export interface WeatherCondition {
  weatherDesc: Array<{
    value: string;
  }>;
}

export interface CurrentCondition {
  temp_C: string;
  temp_F: string;
  weatherDesc: Array<{
    value: string;
  }>;
  humidity: string;
  windspeedKmph: string;
  windspeedMiles: string;
  FeelsLikeC: string;
  FeelsLikeF: string;
}

export interface WeatherResponse {
  current_condition: CurrentCondition[];
  nearest_area: Array<{
    areaName: Array<{
      value: string;
    }>;
    country: Array<{
      value: string;
    }>;
  }>;
}

// Student types
export interface Student {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

// News types
export interface NewsArticle {
  id: number;
  title: string;
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
}

export interface NewsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NewsArticle[];
}
