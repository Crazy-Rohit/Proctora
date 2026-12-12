// Data Science & Statistics, part 4: pandas/NumPy behaviour, clustering, PCA, trees and ensembles, time series, visualisation.
// All code outputs below were verified by running them (NumPy and pandas).
export default [
  // ---------- pandas / NumPy (code verified) ----------
  ['medium', 'NumPy versus pandas std', 'What does this script print?',
    ['2.0 2.14', '2.14 2.0', '2.0 2.0', '2.14 2.14'], 0, ['pandas', 'numpy', 'standard-deviation'],
    `import numpy as np
import pandas as pd

x = [2, 4, 4, 4, 5, 5, 7, 9]
print(round(np.std(x), 2), round(pd.Series(x).std(), 2))`],
  ['easy', 'Row broadcasting', 'What does this code print?',
    ['[[11, 22, 33], [14, 25, 36]]', '[[11, 12, 13], [24, 25, 26]]', '[[11, 22, 33], [44, 55, 66]]', 'It raises a shape mismatch error'], 0, ['numpy', 'broadcasting'],
    `import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])
b = np.array([10, 20, 30])
print((a + b).tolist())`],
  ['easy', 'Column broadcasting', 'What does this code print?',
    ['[[11, 12, 13], [24, 25, 26]]', '[[11, 22, 33], [14, 25, 36]]', '[[11, 12, 13], [14, 15, 16]]', 'It raises a shape mismatch error'], 0, ['numpy', 'broadcasting'],
    `import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])
c = np.array([[10], [20]])
print((a + c).tolist())`],
  ['easy', 'NaN in mean', 'What does this code print?',
    ['nan 2.0', '2.0 2.0', 'nan nan', '2.0 nan'], 0, ['pandas', 'numpy', 'missing-data'],
    `import numpy as np
import pandas as pd

print(np.mean([1, np.nan, 3]), pd.Series([1, np.nan, 3]).mean())`],
  ['medium', 'loc versus iloc', 'What does this code print?',
    ['30 20', '20 30', '20 20', '30 30'], 0, ['pandas', 'indexing'],
    `import pandas as pd

s = pd.Series([10, 20, 30], index=[3, 2, 1])
print(s.loc[1], s.iloc[1])`],
  ['easy', 'Inclusive label slice', 'What does this code print?',
    ['3 2', '2 2', '2 3', '3 3'], 0, ['pandas', 'indexing'],
    `import pandas as pd

df = pd.DataFrame({'v': [5, 6, 7, 8]})
print(len(df.loc[0:2]), len(df.iloc[0:2]))`],
  ['hard', 'Left merge with duplicate keys', 'How many rows does the merged result contain?',
    ['4', '3', '5', '6'], 0, ['pandas', 'merge'],
    `import pandas as pd

left = pd.DataFrame({'id': [1, 2, 3], 'x': ['a', 'b', 'c']})
right = pd.DataFrame({'id': [1, 1, 2], 'y': [10, 20, 30]})
print(len(left.merge(right, on='id', how='left')))`],
  ['medium', 'value_counts and missing values', 'What does this code print?',
    ['3 4', '4 4', '3 3', '2 4'], 0, ['pandas', 'missing-data'],
    `import pandas as pd

v = pd.Series(['a', 'b', 'a', None])
print(v.value_counts().sum(), v.value_counts(dropna=False).sum())`],
  ['easy', 'Boolean masks need ampersand', 'What happens when this code runs?',
    ['It raises ValueError: the truth value of a Series is ambiguous', 'It returns the rows where both conditions are true', 'It returns an empty DataFrame', 'It raises KeyError for column b'], 0, ['pandas', 'boolean-indexing'],
    `import pandas as pd

d = pd.DataFrame({'a': [1, 2, 3], 'b': [4, 5, 6]})
print(d[d.a > 1 and d.b < 6])`],
  ['medium', 'NumPy slices are views', 'What does this code print?',
    ['[99, 1, 2, 3, 4]', '[0, 1, 2, 3, 4]', '[99, 99, 2, 3, 4]', '[99]'], 0, ['numpy', 'views'],
    `import numpy as np

a = np.arange(5)
b = a[:2]
b[0] = 99
print(a.tolist())`],
  ['hard', 'Boolean mask makes a copy', 'What does this code print?',
    ['[0, 1, 2, 3, 4]', '[0, 1, 2, 99, 4]', '[99, 4]', '[0, 1, 2, 99, 99]'], 0, ['numpy', 'views', 'boolean-indexing'],
    `import numpy as np

a = np.arange(5)
b = a[a > 2]
b[0] = 99
print(a.tolist())`],
  ['medium', 'groupby transform', 'What does this code print?',
    ['[2.0, 2.0, 5.0]', '[2.0, 5.0]', '[1, 3, 5]', '[3.0, 3.0, 3.0]'], 0, ['pandas', 'groupby'],
    `import pandas as pd

g = pd.DataFrame({'k': ['x', 'x', 'y'], 'v': [1, 3, 5]})
print(g.groupby('k')['v'].transform('mean').tolist())`],
  ['hard', 'Chained assignment', 'The script is run (a warning may appear on stderr). What does it print?',
    ['[0, 0, 0]', '[0, 9, 9]', '[9, 9, 9]', '[0, 9, 0]'], 0, ['pandas', 'chained-assignment'],
    `import pandas as pd

d = pd.DataFrame({'a': [1, 2, 3], 'b': [0, 0, 0]})
d[d.a > 1]['b'] = 9
print(d['b'].tolist())`],
  ['hard', 'Percentile interpolation', 'By default NumPy interpolates linearly between data points. What does this print?',
    ['1.75', '1', '2', '1.5'], 0, ['numpy', 'quantiles'],
    `import numpy as np

print(np.percentile([1, 2, 3, 4], 25))`],
  ['easy', 'Rolling mean warm-up', 'What does this code print?',
    ['[nan, 1.5, 2.5, 3.5]', '[1.5, 2.5, 3.5]', '[1.0, 1.5, 2.5, 3.5]', '[nan, nan, 2.5, 3.5]'], 0, ['pandas', 'time-series', 'rolling'],
    `import pandas as pd

print(pd.Series([1, 2, 3, 4]).rolling(2).mean().tolist())`],

  // ---------- Clustering and PCA ----------
  ['easy', 'K-means objective', 'What does the k-means algorithm try to minimise?',
    ['The total within-cluster sum of squared distances to the centroids', 'The distance between the cluster centroids', 'The number of points in the smallest cluster, so that no cluster stays tiny', 'The largest distance between any two points'], 0, ['clustering', 'k-means']],
  ['medium', 'K-means and feature scale', 'A k-means model uses age (0 to 100) and income (0 to 200,000). What goes wrong if the features are not scaled?',
    ['Income dominates the distance, so clusters mostly reflect income', 'Age dominates the distance because it is smaller', 'The algorithm fails to converge in all cases', 'Both features are automatically normalised by the algorithm'], 0, ['clustering', 'k-means', 'scaling']],
  ['medium', 'When k-means is a poor fit', 'Data form two interleaved crescent shapes plus some noise points. Which method is more suitable than k-means?',
    ['DBSCAN, which finds arbitrarily shaped dense regions', 'k-means with a much larger k and no feature scaling at all', 'Linear regression on the coordinates', 'PCA with one component'], 0, ['clustering', 'dbscan']],
  ['medium', 'Silhouette score', 'What does an average silhouette score close to +1 indicate?',
    ['Points are well matched to their own cluster and far from other clusters', 'Points are about as close to other clusters as to their own', 'Most points are assigned to the wrong cluster', 'The data contain too many features'], 0, ['clustering', 'silhouette']],
  ['easy', 'First principal component', 'What does the first principal component of a data set represent?',
    ['The direction along which the data have maximum variance', 'The feature with the highest correlation to the target', 'The direction along which the data have minimum variance', 'The mean of all features'], 0, ['pca', 'dimensionality-reduction']],
  ['medium', 'Explained variance ratio', 'A PCA on 4 standardised features gives eigenvalues 4, 2, 1 and 1. What fraction of total variance do the first two components explain?',
    ['75%', '50%', '60%', '87.5%'], 0, ['pca', 'explained-variance']],
  ['hard', 'Centering and scaling in PCA', 'Why is it usually important to centre and often scale the features before applying PCA?',
    ['Otherwise the components are dominated by large means and large-scale features', 'PCA only works on integer-valued features', 'Scaling guarantees the components predict the target', 'It makes the covariance matrix singular, which is a requirement for PCA to work'], 0, ['pca', 'scaling']],

  // ---------- Trees and ensembles ----------
  ['easy', 'Gini impurity of a node', 'A decision tree node contains 30 samples of class A and 10 of class B. What is its Gini impurity?',
    ['0.375', '0.25', '0.5', '0.75'], 0, ['tree-models', 'gini']],
  ['hard', 'Gini reduction of a split', 'A node holds 10 positives and 10 negatives. A split yields one child with 8 positives and 2 negatives and another with 2 positives and 8 negatives. What is the Gini reduction (parent minus weighted children)?',
    ['0.18', '0.32', '0.50', '0.82'], 0, ['tree-models', 'gini', 'information-gain']],
  ['easy', 'Random forest versus one tree', 'How does a random forest typically differ from a single deep decision tree in terms of error?',
    ['It reduces variance by averaging many decorrelated trees', 'It reduces bias by fitting residuals', 'It removes the need for training data', 'It always has higher variance'], 0, ['ensembles', 'random-forest', 'variance']],
  ['medium', 'Boosting versus bagging', 'Which statement correctly contrasts gradient boosting with a random forest?',
    ['Boosting builds trees sequentially, each correcting the previous ones; forests build them independently', 'Boosting builds trees independently on bootstrap samples; random forests build them strictly one after another', 'Boosting uses only one deep tree; forests use stumps only', 'Both build trees sequentially, but forests use a learning rate'], 0, ['ensembles', 'boosting', 'bagging']],
  ['hard', 'Bias of impurity importance', 'Which problem is known to affect impurity-based (mean decrease in impurity) feature importances in tree ensembles?',
    ['They favour high-cardinality or continuous features, even uninformative ones', 'They can be negative for useful features', 'They are only defined for regression', 'They ignore the training data completely'], 0, ['tree-models', 'feature-importance']],
  ['hard', 'Trees cannot extrapolate', 'A tree-based regressor is trained on target values between 10 and 100 as a function of time. What does it predict for a time far beyond the training range?',
    ['Roughly the value of the last leaf region (no trend extrapolation)', 'A value that keeps following the linear trend seen in the training data', 'A value above 100 that grows with time', 'A missing value'], 0, ['tree-models', 'extrapolation']],

  // ---------- Time series ----------
  ['easy', 'Stationarity and differencing', 'A series has a clear upward trend and non-constant mean. Which simple transformation often makes it closer to stationary?',
    ['First differencing (subtract the previous value)', 'Multiplying by the sample size', 'Randomly shuffling observations', 'Replacing values by their ranks over time'], 0, ['time-series', 'stationarity']],
  ['medium', 'Seasonal naive baseline', 'For daily data with a strong weekly pattern, what does a seasonal-naive forecast predict for next Tuesday?',
    ['The value observed on the most recent Tuesday', 'The average of the seven most recent days, whichever weekday each is', 'The value observed yesterday', 'The overall mean of the series'], 0, ['time-series', 'baseline', 'seasonality']],
  ['hard', 'Autocorrelated residuals', 'A regression on time-ordered data leaves residuals whose lag-1 autocorrelation is strongly positive. What is the consequence for inference?',
    ['Standard errors are usually understated, so p-values look too small', 'Coefficient estimates become invalid for prediction', 'Standard errors are overstated, so p-values look too large', 'Nothing; independence is not needed for OLS inference'], 0, ['time-series', 'autocorrelation', 'regression']],

  // ---------- Data visualisation ----------
  ['easy', 'Truncated bar chart axis', 'Why is starting a bar chart\'s y-axis at 95 instead of 0 considered misleading?',
    ['Bar length encodes value, so truncation exaggerates differences', 'Bars must always be drawn in sorted order', 'Axes must always show negative values', 'It makes the chart impossible to read once it is printed in grayscale'], 0, ['visualisation', 'bar-chart', 'honesty']],
  ['easy', 'Overplotting', 'A scatter plot of one million points is a solid blob. Which technique helps most?',
    ['Use transparency or a hexbin/density plot', 'Switch to a pie chart', 'Make every marker larger', 'Remove the axis labels'], 0, ['visualisation', 'scatter-plot', 'overplotting']],
  ['medium', 'Histogram bin width', 'What is the effect of choosing too few bins in a histogram?',
    ['Important features such as multiple modes can be hidden', 'Noise dominates and random bumps appear', 'The total area is no longer 1 for a density histogram, because bins are wider', 'The data are automatically smoothed without bias'], 0, ['visualisation', 'histogram']],
];
